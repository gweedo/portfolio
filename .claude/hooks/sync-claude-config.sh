#!/bin/bash
set -e

REMOTE_FILE="/workspaces/CV/.claude/.sync-remote"
CLAUDE_DIR="/workspaces/CV/.claude"

if [ ! -f "$REMOTE_FILE" ]; then
  echo "ERROR: No remote configured. Run /sync-claude-config to set it up." >&2
  exit 1
fi

REMOTE_URL=$(tr -d '[:space:]' < "$REMOTE_FILE")
WORK_DIR=$(mktemp -d)
trap "rm -rf '$WORK_DIR'" EXIT

echo "Remote: $REMOTE_URL"

# Clone or init
if git clone "$REMOTE_URL" "$WORK_DIR/repo" 2>/dev/null; then
  echo "Cloned existing repo."
else
  echo "Remote appears empty or new — initialising local repo."
  git init "$WORK_DIR/repo"
  cd "$WORK_DIR/repo"
  git remote add origin "$REMOTE_URL"
  cd - > /dev/null
fi

REPO="$WORK_DIR/repo"

# Copy files — skip local-only items
for item in settings.json hooks commands; do
  src="$CLAUDE_DIR/$item"
  [ -e "$src" ] || continue
  if [ -d "$src" ]; then
    cp -r "$src" "$REPO/$item"
  else
    cp "$src" "$REPO/$item"
  fi
done

# Remove local-only files from the copy
rm -f "$REPO/settings.local.json"
rm -f "$REPO/.sync-remote"

cd "$REPO"
git config user.name "$(git -C /workspaces/CV config user.name)"
git config user.email "$(git -C /workspaces/CV config user.email)"

git add -A

if git diff --cached --quiet; then
  echo "Nothing changed — repo already up to date."
  exit 0
fi

COMMIT_MSG="chore: sync claude config ($(date +'%Y-%m-%d %H:%M'))"
git commit -m "$COMMIT_MSG"

# Push; use main or master depending on what exists on remote
BRANCH=$(git rev-parse --abbrev-ref HEAD 2>/dev/null || echo "main")
git push origin "$BRANCH" 2>/dev/null || git push --set-upstream origin "$BRANCH"

echo "Pushed: $COMMIT_MSG"

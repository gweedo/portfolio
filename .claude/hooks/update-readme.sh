#!/bin/bash
# Guard against infinite recursion: this hook spawns a new claude session,
# which would also fire Stop hooks when it ends.
LOCKFILE="/tmp/.cv-readme-update.lock"
[ -f "$LOCKFILE" ] && exit 0
touch "$LOCKFILE"
trap "rm -f '$LOCKFILE'" EXIT

cd /workspaces/CV
claude -p "Review the current state of the codebase and update README.md so it accurately reflects any changes. Check src/data/cv.ts, package.json, vite.config.ts, src/components/ (Nav.tsx now implements a responsive burger menu below 900px using pure CSS and React state), src/index.css, and .github/workflows/ against the current README content. Only update sections that are outdated; preserve existing structure, tone, badges, and formatting." --allowedTools Read,Edit 2>/dev/null || true

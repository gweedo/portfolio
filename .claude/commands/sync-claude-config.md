Sync the local .claude/ configuration to the user's personal GitHub Claude-config repository.

## Steps

1. **Find the remote URL.**
   Read `/workspaces/CV/.claude/.sync-remote`.
   - If the file doesn't exist, ask the user for their GitHub repo URL (e.g. `https://github.com/ThisGweedo/claude-config.git`), then write it to that file before continuing.

2. **Run the sync script.**
   ```
   bash /workspaces/CV/.claude/hooks/sync-claude-config.sh
   ```
   The script will:
   - Clone the remote into a temp directory (or init a new repo if it's empty/new)
   - Copy `settings.json`, `hooks/`, and `commands/` — skipping `settings.local.json` and `.sync-remote`
   - Commit and push any changes

3. **Report the outcome** — confirm what was pushed, or note if there was nothing new to sync.

## Notes
- `.sync-remote` is never synced (it's personal to this machine).
- `settings.local.json` is never synced (it contains local overrides only).
- If the push fails due to auth, tell the user to configure a personal access token via `git credential` or use SSH.

#!/usr/bin/env bash
# Cloud environment setup script for Agent Protocol projects.
# Paste the body below into the environment's "Setup script" field
# (claude.ai/code, environment settings). It runs as root before Claude Code
# starts, and its result is cached for up to about 7 days, so it never fails the
# session: the repo's root CLAUDE.md still pulls the latest at session start.

PROTOCOL_DIR="$HOME/.agents"
if [ -d "$PROTOCOL_DIR/.git" ]; then
  git -C "$PROTOCOL_DIR" pull --ff-only --quiet || true
else
  git clone --depth 1 --quiet https://github.com/seanivore/agent-protocol.git "$PROTOCOL_DIR" || true
fi

# The screenshot tool's dependencies (Playwright is preinstalled in cloud images).
[ -f "$PROTOCOL_DIR/tools/package-lock.json" ] && npm ci --prefix "$PROTOCOL_DIR/tools" --silent >/dev/null 2>&1 || true

exit 0

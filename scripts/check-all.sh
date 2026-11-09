#!/usr/bin/env bash

set -e

ROOT_DIR="$(git rev-parse --show-toplevel)"

echo "Running Backend Checks..."
cd "$ROOT_DIR/backend"
npm run lint
npm run format:check

echo "Running Frontend Checks..."
cd "$ROOT_DIR/frontend"
npm run lint
npm run build

echo "Running Python AI Agent Checks..."
cd "$ROOT_DIR/ai-agents"

RUFF="$ROOT_DIR/ai-agents/venv/bin/ruff"

"$RUFF" check .
"$RUFF" format --check .

echo "All project checks passed!"
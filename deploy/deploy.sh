#!/usr/bin/env bash
set -euo pipefail

# Usage on VPS:
#   export GHCR_USER=your-github-username
#   export GHCR_TOKEN=github_pat_xxx   # classic PAT with read:packages (or write if private)
#   export IMAGE=ghcr.io/your-github-username/riyanathariq.space:latest
#   ./deploy/deploy.sh

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [[ -z "${IMAGE:-}" ]]; then
  echo "IMAGE is required, e.g. ghcr.io/<user>/riyanathariq.space:latest"
  exit 1
fi

if [[ -n "${GHCR_USER:-}" && -n "${GHCR_TOKEN:-}" ]]; then
  echo "$GHCR_TOKEN" | docker login ghcr.io -u "$GHCR_USER" --password-stdin
fi

echo "==> Pulling $IMAGE"
docker compose pull

echo "==> Restarting container"
docker compose up -d --remove-orphans

echo "==> Cleanup old images"
docker image prune -f

echo "==> Status"
docker compose ps
curl -sI http://127.0.0.1:3000 | head -5 || true
echo "Deploy done."

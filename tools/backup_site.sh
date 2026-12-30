#!/usr/bin/env bash
# 改版前备份 —— git tag + tar + dist 快照
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
TAG="${TAG:-pre-redesign-$(date +%Y%m%d)}"
cd "$REPO"
git tag -f "$TAG"
mkdir -p "$HOME/backup"
tar --exclude=node_modules -czf "$HOME/backup/site-$TAG.tar.gz" .
rm -rf "$HOME/backup/dist-$TAG"
cp -a docs/.vitepress/dist "$HOME/backup/dist-$TAG" 2>/dev/null || true
echo "tag=$TAG  tarball=$HOME/backup/site-$TAG.tar.gz  dist=$HOME/backup/dist-$TAG"

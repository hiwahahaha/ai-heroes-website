#!/usr/bin/env bash
# 一键恢复改版前站点（默认只改本地并重建；--push 则推送到线上）
# 用法: bash tools/rollback_site.sh [--push] [TAG]
set -euo pipefail
REPO="$(cd "$(dirname "$0")/.." && pwd)"
TAG="pre-redesign-20261230"
PUSH=0
for a in "$@"; do
  case "$a" in
    --push) PUSH=1 ;;
    *) TAG="$a" ;;
  esac
done
cd "$REPO"
git rev-parse -q --verify "refs/tags/$TAG" >/dev/null || { echo "tag $TAG 不存在"; exit 1; }
echo "恢复到 tag: $TAG ($(git rev-parse --short $TAG))"
git checkout master
git reset --hard "$TAG"
git clean -fd docs/pages 2>/dev/null || true
npm run docs:build --silent
echo "本地已重建 dist（旧版）。"
if [ "$PUSH" = "1" ]; then
  git push origin master
  echo "已推送 master → GitHub Actions 发布；Cloudflare HTML 缓存(600s)需 purge 或等 10 分钟。"
else
  echo "未推送。要上线请重跑: bash tools/rollback_site.sh --push"
fi

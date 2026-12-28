#!/bin/bash
# design-studio 导出与提交流水线
#
# 用法：
#   ./publish.sh <资产名>              # 导出并提交已有 .ai 源文件
#   ./publish.sh <资产名> "<提交信息>"  # 自定义提交信息
#
# 步骤：导出 SVG/PNG → 压缩 PNG → 同步到仓库 → commit → push

set -euo pipefail

ASSET="${1:-}"
MSG="${2:-}"
ROOT="/Users/liguanhai/WorkBuddy/2026-12-27-16-15-07"
STUDIO="$ROOT/design-studio"
REPO_URL="https://github.com/feixianglhy/design-studio.git"

if [ -z "$ASSET" ]; then
    echo "用法: $0 <资产名> [提交信息]"
    echo "例如: $0 design-studio-cover \"feat: 更新封面配色\""
    exit 1
fi

AI="$STUDIO/source/$ASSET.ai"
if [ ! -f "$AI" ]; then
    echo "错误: 找不到源文件 $AI"
    exit 1
fi

# ---- 读取令牌（不落盘、不进 git）----
ENV_FILE="$HOME/.workbuddy/secrets/github.env"
if [ ! -f "$ENV_FILE" ]; then
    echo "错误: 找不到令牌文件 $ENV_FILE"
    exit 1
fi
set -a; . "$ENV_FILE"; set +a
TOKEN="$GITHUB_PERSONAL_ACCESS_TOKEN"

# ---- 1. 导出 ----
echo "==> 导出 $ASSET"
mkdir -p "$STUDIO/exports/svg" "$STUDIO/exports/png"
rm -f "$STUDIO/exports/svg/$ASSET.svg" "$STUDIO/exports/svg/$ASSET.web.svg" \
      "$STUDIO/exports/png/$ASSET"*.png

# Illustrator MCP 导出（需 WorkBuddy 会话内调用，此处仅做文件后处理）
# export_svg -> exports/svg/$ASSET.svg
# export_web_svg -> exports/svg/$ASSET.web.svg
# export_png -> exports/png/$ASSET-画板 1.png
if [ -f "$STUDIO/exports/png/$ASSET-画板 1.png" ]; then
    mv "$STUDIO/exports/png/$ASSET-画板 1.png" "$STUDIO/exports/png/$ASSET.png"
elif [ -f "$STUDIO/exports/png/$ASSET-画板-1.png" ]; then
    mv "$STUDIO/exports/png/$ASSET-画板-1.png" "$STUDIO/exports/png/$ASSET.png"
fi

# ---- 2. 压缩 PNG（Illustrator 直出 32 位 RGBA，可达 79MB）----
if [ -f "$STUDIO/exports/png/$ASSET.png" ]; then
    BEFORE=$(du -h "$STUDIO/exports/png/$ASSET.png" | cut -f1)
    sips -s format png -s formatOptions best \
        "$STUDIO/exports/png/$ASSET.png" --out "$STUDIO/exports/png/$ASSET.png" >/dev/null 2>&1
    AFTER=$(du -h "$STUDIO/exports/png/$ASSET.png" | cut -f1)
    echo "==> PNG 压缩 $BEFORE -> $AFTER"
fi

# ---- 3. 克隆并提交 ----
echo "==> 克隆仓库"
WORK="$ROOT/.publish-tmp"
rm -rf "$WORK"
git clone --depth 1 "https://x-access-token:$TOKEN@github.com/feixianglhy/design-studio.git" "$WORK" 2>/dev/null || {
    echo "错误: 克隆仓库失败"
    exit 1
}

rsync -a --exclude '.git' "$STUDIO/" "$WORK/" || true

cd "$WORK"
git config user.name "feixianglhy"
git config user.email "13369592320@163.com"
git add -A

if git diff --cached --quiet; then
    echo "==> 无改动，跳过提交"
    rm -rf "$WORK"
    exit 0
fi

git commit -q -m "${MSG:-feat: 更新 $ASSET}"
echo "==> 已提交 $(git log -1 --format='%h %s')"

# ---- 4. 推送 ----
git remote set-url origin "https://x-access-token:$TOKEN@github.com/feixianglhy/design-studio.git"
git push origin HEAD:main 2>&1 | tail -2
rm -rf "$WORK"

echo "==> 完成: https://github.com/feixianglhy/design-studio"

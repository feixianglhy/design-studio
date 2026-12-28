#!/bin/bash
# design-studio 导出与提交流水线（Illustrator 2027 适配版）
#
# 用法：
#   ./publish.sh <资产名>              # 用默认提交信息
#   ./publish.sh <资产名> "<提交信息>"  # 自定义提交信息
#
# 步骤：生成 SVG → sips 转 PNG → 同步到仓库 → commit → push

set -euo pipefail

ASSET="${1:-}"
MSG="${2:-}"
ROOT="/Users/liguanhai/WorkBuddy/2026-12-27-16-15-07"
STUDIO="$ROOT/design-studio"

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

# ---- 1. 生成 SVG（Illustrator 2027 已移除脚本侧 SVG 导出，改为独立生成）----
echo "==> 生成 SVG"
if [ -f "$STUDIO/source/build-svg.py" ]; then
    python3 "$STUDIO/source/build-svg.py" "$STUDIO/exports/svg/$ASSET.svg"
else
    echo "    跳过（无 build-svg.py）"
fi

# ---- 2. SVG → PNG（sips，macOS 自带）----
SVG="$STUDIO/exports/svg/$ASSET.svg"
PNG="$STUDIO/exports/png/$ASSET.png"
if [ -f "$SVG" ]; then
    mkdir -p "$STUDIO/exports/png"
    rm -f "$PNG"
    sips -s format png -Z 1280 "$SVG" --out "$PNG" >/dev/null 2>&1
    if [ -f "$PNG" ]; then
        echo "==> PNG 已生成 ($(du -h "$PNG" | cut -f1))"
    else
        echo "    PNG 转换失败"
    fi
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

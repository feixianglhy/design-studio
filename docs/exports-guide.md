# 导出产物说明

## SVG

`exports/svg/*.svg` 由 Illustrator "Save As" 导出，参数：

- profile: `svg_1.1`
- styling: `internal_css`
- preserveEditability: `true`（保留 Illustrator 编辑数据，可在 AI 中重新打开继续编辑）

若只需网页用的精简 SVG，可改用 `export_web_svg`（自动 minify、去冗余坐标）。

## PNG

`exports/png/*.png` 由 "Export As > PNG" 导出：

- scale: 100%（即 1280 px 宽，72 ppi 基准）
- transparent: false

**注意体积**：Illustrator 直出为 32 位 RGBA，同一张 1280×800 图可达 70–80 MB。
提交前用 `sips` 压缩：

```bash
sips -s format png -s formatOptions best \
  "exports/png/design-studio-cover.png" --out "exports/png/design-studio-cover.png"
```

压缩后通常在 70 KB 以内。

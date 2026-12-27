# 设计规范

design-studio 的视觉基调与生产规则。所有新资产沿用此规范。

## 色板

| 令牌 | 色值 | 用途 |
|---|---|---|
| `ink` | `#12141C` | 主文字、深色块 |
| `paper` | `#F4F1EA` | 画布底色、反白镂空 |
| `blue` | `#2B5CE6` | 主品牌色、强调标题 |
| `teal` | `#12B5A5` | 辅助色、点缀圆 |
| `coral` | `#FF6B4A` | 强调色、行动点 |
| `amber` | `#F5B82E` | 点缀色 |
| `muted` | `#8A8F9C` | 次级文字 |
| `line` | `#D8D3C8` | 分隔线、描边圆 |

## 字体

| 角色 | PostScript 名称 | 字号 | 字距 |
|---|---|---|---|
| 主标题 | `HelveticaNeue-Bold` | 132 | -40 |
| 品牌标签 | `HelveticaNeue-Bold` | 17 | 220 |
| 正文 | `HelveticaNeue-Light` | 21 | 8 |
| 页脚 | `HelveticaNeue-Medium` | 14 | 180 |

## 版心

- 画板 1280 × 800 pt（社交横版预设）
- 左右安全边距 80 pt
- 顶部基线 62 pt，底部基线 712 pt

## 目录结构

```
source/     Illustrator 源文件（.ai）与生成脚本（.jsx）
exports/
  svg/      矢量导出，保留可编辑性
  png/      位图导出，1280px 宽
assets/     可复用素材（图标、色卡、字体子集）
docs/       规范与说明文档
```

## 生产流程

1. 在 Illustrator 中用 MCP 绘图工具构建，**x/y 一律指元素左上角**。
2. 图层自下而上：`01-base` → `02-shapes` → `03-type`。
3. 保存 `.ai` 到 `source/`。
4. 导出 SVG 到 `exports/svg/`、PNG 到 `exports/png/`。
5. 提交前用 `sips` 压缩 PNG（Illustrator 直出为 32 位 RGBA，体积可能上百 MB）。

## Illustrator API 注意事项（本机 30.8.2 实测）

- `doc.rectangles` / `doc.ellipses` 集合**不存在**，需用 `doc.pathItems.rectangle(top, left, w, h)` 方法形式。
- `pathItems.add()` 需配 `setEntirePath([[x,y],...])`，**没有 `setPoints`**。
- point 文本的 y 是**基线**，实际渲染顶部 ≈ y − 0.857 × 字号；area 文本的 y 即顶部。
- `create_document_from_preset` 的 preset 参数在当前版本有 bug（会误判为应用名），改用 JSX 建文档更稳。

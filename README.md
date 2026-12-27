# design-studio

设计制图资产仓。存放 Illustrator 源文件、导出产物与设计规范。

## 目录

| 目录 | 内容 |
|---|---|
| `source/` | Illustrator 源文件（`.ai`）与生成脚本（`.jsx`） |
| `exports/svg/` | 矢量导出，保留 Illustrator 可编辑性 |
| `exports/png/` | 位图导出，1280 px 宽 |
| `assets/` | 可复用素材 |
| `docs/` | 设计规范与说明 |

## 当前资产

### design-studio-cover

一张 1280 × 800 的品牌封面，为本仓自身而作。

| 文件 | 说明 |
|---|---|
| `source/design-studio-cover.ai` | 可编辑源文件，含 `01-base` / `02-shapes` / `03-type` 三个图层 |
| `source/design-studio-cover.jsx` | 生成该设计的脚本，可重跑复现 |
| `source/setup-doc.jsx` | 新建文档与图层的脚本 |
| `exports/svg/design-studio-cover.svg` | 矢量导出，保留编辑性 |
| `exports/png/design-studio-cover.png` | 位图导出 |

## 用 WorkBuddy 生成

在 WorkBuddy 中可直接用自然语言驱动 Illustrator MCP 完成制图、导出与提交，
无需手动打开 Illustrator。

## 规范

详见 [docs/design-system.md](docs/design-system.md)。

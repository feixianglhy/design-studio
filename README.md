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
| `exports/svg/design-studio-cover.svg` | 矢量导出，保留可编辑性 |
| `exports/svg/design-studio-cover.web.svg` | 精简矢量导出，网页用（3 KB vs 2.4 MB） |
| `exports/png/design-studio-cover.png` | 位图导出 |

## 怎么用

**在 WorkBuddy 里直接说人话就行**，例如：

```
在 design-studio 画一张 1080×1080 的方形封面，主题是秋季新品，沿用现有色板
```

我会自动建文档、绘图、导出 SVG/PNG、压缩、提交、推送。

批量或重复发布用脚本：

```bash
./publish.sh design-studio-cover "feat: 更新封面配色"
```

完整说明见 [docs/usage.md](docs/usage.md)。

## 规范

- 设计规范：[docs/design-system.md](docs/design-system.md)
- 使用指南：[docs/usage.md](docs/usage.md)
- 导出说明：[docs/exports-guide.md](docs/exports-guide.md)

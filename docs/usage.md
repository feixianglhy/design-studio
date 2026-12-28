# 设计制图仓 · 使用指南

## 这是什么

一个**设计资产仓**，不是插件、不是 API。它做两件事：

1. 按固定目录规范**存放**设计资产（源文件、导出物、令牌、规范文档）
2. 提供一条**可复现的生产流程**：用自然语言驱动 Illustrator 出图 → 导出多规格 → 提交回仓

调用方式是**直接对它说人话**，不需要记任何命令。

## 三种调用方式

### 方式一：自然语言（推荐）

在 WorkBuddy 里直接说需求，例如：

```
在 design-studio 画一张 1080×1080 的方形封面，主题是秋季新品，
沿用现有色板，导出 SVG 和 PNG 并提交
```

```
给 design-studio 加一套 12 个图标，
线宽 2px、24×24 网格、currentColor 风格
```

```
把 design-studio-cover 的主色从 #2B5CE6 换成 #FF6B4A，重新导出并提交
```

```
基于 design-studio-cover 出一个 A4 竖版单页，右侧主视觉挪到下方
```

我会自动完成：建文档 → 绘图 → 存 .ai → 导出 SVG/PNG → 压缩 → 提交 → 推送。

**你只需要提供**：要什么内容、什么尺寸、什么风格倾向。其余按仓里的规范走。

### 方式二：脚本（批量/重复用）

```bash
cd ~/WorkBuddy/2026-12-27-16-15-07/design-studio

./publish.sh design-studio-cover                      # 用默认提交信息
./publish.sh design-studio-cover "feat: 更新封面配色"   # 自定义提交信息
```

脚本做三件事：压缩 PNG（Illustrator 直出可达 79MB）→ rsync 同步 → commit + push。

注意：脚本**不含导出步骤**（导出需要 MCP 控制 Illustrator），只处理导出后的文件。

### 方式三：直接用 GitHub MCP 工具

在会话里我可以直接调这些工具，你也可以让我用：

| 意图 | 工具 |
|---|---|
| 读文件/列目录 | `get_file_contents` |
| 推送文本文件 | `push_files` |
| 建分支 / 开 PR / 合并 | `create_branch` / `create_pull_request` / `merge_pull_request` |
| 管理 Issue | `create_issue` / `update_issue` / `list_issues` |
| 查提交历史 | `list_commits` |

**二进制文件（.ai / .png / .svg）不能走 `push_files`**（只接受明文 content），
必须用 `publish.sh` 或 git 命令。

## 目录规范

```
source/     .ai 源文件 + .jsx 生成脚本
exports/
  svg/      *.svg（保留编辑性，大） + *.web.svg（minify，网页用）
  png/      位图导出
assets/     可复用素材（tokens.css 等）
docs/       规范文档
```

新增资产遵循 `docs/design-system.md` 的色板与字体规范。

## 常用请求模板

复制即用：

| 想要什么 | 直接说 |
|---|---|
| 新封面 | `画一张 X 主题的封面，尺寸 Y，沿用现有色板，导出并提交` |
| 改现有资产 | `把 <资产名> 的 <某元素> 改成 <描述>，重新导出提交` |
| 出多尺寸 | `给 <资产名> 出一套 1920/1080、1080/1080、1080/1920 三版` |
| 加图标 | `在 assets/ 加一套 N 个图标，风格 Y` |
| 排版物 | `用 InDesign 做一个 A4 的 <类型>，内容是 <描述>` |
| 批量导出 | `把 source/ 下所有 .ai 都导出 SVG + PNG 并提交` |

## 环境依赖

- Adobe Illustrator 2026（本机 30.8.2）+ InDesign 2026，MCP 走 extendscript 后端
- GitHub 令牌在 `~/.workbuddy/secrets/github.env`
- 本机未装 `gh` CLI，命令行走 `git` + curl

## 已知坑速查

1. `create_document_from_preset` 有 bug → 改用 JSX 建文档
2. Illustrator 30.8.2：`doc.rectangles`/`doc.ellipses` 不存在；`pathItems.rectangle(top,left,w,h)` 参数是 top/left 顺序
3. point 文本 y 是基线，渲染顶部 ≈ y − 0.857×字号；正文用 `kind: area`
4. PNG 必须 `sips` 压缩才能提交
5. 二进制文件不能用 `push_files`

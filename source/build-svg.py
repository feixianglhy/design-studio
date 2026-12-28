#!/usr/bin/env python3
"""生成 design-studio-cover 的 SVG。

Illustrator 2027 (31.0.1) 的 ExtendScript 沙箱已移除 SVG/PNG 导出 API，
因此矢量导出改为独立生成，与 .ai 源文件保持同一套设计参数。

用法：python3 build-svg.py [输出路径]
"""

import sys
from pathlib import Path

# ---- 设计参数（与 design-studio-cover.jsx 保持一致）----
W, H = 1280, 800
INK = "#12141C"
PAPER = "#F4F1EA"
BLUE = "#2B5CE6"
TEAL = "#12B5A5"
CORAL = "#FF6B4A"
AMBER = "#F5B82E"
MUTED = "#8A8F9C"
LINE = "#D8D3C8"

OUT = Path(sys.argv[1] if len(sys.argv) > 1 else
           Path(__file__).resolve().parent.parent / "exports/svg/design-studio-cover.svg")


def rect(x, y, w, h, fill, opacity=None, cls=""):
    op = f' opacity="{opacity}"' if opacity is not None else ""
    c = f' class="{cls}"' if cls else ""
    return f'  <rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}"{op}{c}/>'


def circle(cx, cy, r, fill, opacity=None):
    op = f' opacity="{opacity}"' if opacity is not None else ""
    return f'  <circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}"{op}/>'


def text(x, y, content, size, fill, weight="400", family="Helvetica Neue, Helvetica, Arial, sans-serif",
         letter_spacing=None, anchor="start"):
    ls = f' letter-spacing="{letter_spacing}"' if letter_spacing else ""
    esc = (content.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;"))
    return (f'  <text x="{x}" y="{y}" font-family="{family}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}"{ls} text-anchor="{anchor}">{esc}</text>')


def build():
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" '
        f'viewBox="0 0 {W} {H}">',
        "  <title>design-studio-cover</title>",
        "  <desc>WorkBuddy design-studio 品牌封面。源文件：source/design-studio-cover.ai</desc>",
        "",
        "  <!-- 01-base -->",
        rect(0, 0, W, H, PAPER),
        rect(214, 640, 670, 22, INK, opacity=8),
        rect(110, 80, 1120, 1.5, LINE),
        rect(690, 80, 1120, 1.5, LINE),
        f'  <circle cx="985" cy="400" r="250" fill="none" stroke="{LINE}" stroke-width="2"/>',
        "",
        "  <!-- 02-shapes -->",
        circle(985, 400, 118, BLUE),
        circle(985, 400, 62, PAPER),
        circle(985, 400, 20, CORAL),
        circle(799, 568, 34, TEAL),
        circle(1175, 550, 26, AMBER),
        circle(1157, 224, 44, INK),
        rect(52, 1144, 56, 44, BLUE),
        rect(66, 1164, 16, 16, PAPER),
        rect(470, 80, 176, 7, CORAL),
        "",
        "  <!-- 03-type -->",
        # point 文本在 Illustrator 中 y 为基线；SVG 用 dominant-baseline 还原视觉位置
        text(80, 300 + 96, "Design", 132, INK, weight="700", letter_spacing=-40),
        text(80, 432 + 96, "System", 132, BLUE, weight="700", letter_spacing=-40),
        text(80, 508 + 16, "A living repository for vector source files, design tokens and every "
                           "exported asset. Everything below is real, editable artwork.",
             21, MUTED, weight="300", letter_spacing=8),
        text(80, 62 + 14, "DESIGN STUDIO", 17, INK, weight="700", letter_spacing=220),
        text(80, 712 + 12, "FEIXIANGLHY / DESIGN-STUDIO", 14, INK, weight="500", letter_spacing=180),
        text(990, 712 + 12, "SVG · AI · PNG", 14, MUTED, weight="500", letter_spacing=180),
        text(1148, 712 + 12, "v1.0", 14, CORAL, weight="700", letter_spacing=100),
        "</svg>",
    ]
    return "\n".join(parts) + "\n"


if __name__ == "__main__":
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(build(), encoding="utf-8")
    print(f"SVG 已生成: {OUT} ({OUT.stat().st_size} bytes)")

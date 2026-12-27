// design-studio-cover.jsx
// 在 Adobe Illustrator 中绘制一张品牌封面，输出为可编辑的 .ai 文档。
// 运行：File > Scripts > Other Script（由 WorkBuddy 通过 MCP 触发）
//
// Illustrator 版本说明（30.8.2 实测）：
//   doc.rectangles / doc.ellipses 集合不存在
//   pathItems.rectangle(top, left, width, height) 是方法，参数顺序为 top/left/w/h
//   pathItems.add() 需配合 setEntirePath([[x,y],...])，没有 setPoints
//   textFrames.add() 正常，left/top 可用

(function () {
    var W = 1280, H = 800;

    // 清理上次运行可能残留的文档
    while (app.documents.length > 0) {
        try { app.documents[0].close(SaveOptions.DONOTSAVECHANGES); } catch (e) { break; }
    }

    // 品牌色板
    var INK   = "#12141C"; // 主墨色
    var PAPER = "#F4F1EA"; // 纸底
    var BLUE  = "#2B5CE6"; // 主蓝
    var TEAL  = "#12B5A5"; // 辅助青
    var CORAL = "#FF6B4A"; // 强调橙
    var AMBER = "#F5B82E"; // 点缀黄
    var MUTED = "#8A8F9C"; // 次级灰
    var LINE  = "#D8D3C8"; // 分隔线

    function rgb(hex) {
        var c = new RGBColor();
        c.red   = parseInt(hex.substr(1, 2), 16);
        c.green = parseInt(hex.substr(3, 2), 16);
        c.blue  = parseInt(hex.substr(5, 2), 16);
        return c;
    }

    var doc = app.documents.add(DocumentColorSpace.RGB, W, H);

    // ---- 图层：01-base / 02-shapes / 03-type ----
    var lType  = doc.layers.add(); lType.name  = "03-type";
    var lShape = doc.layers.add(); lShape.name = "02-shapes";
    var lBase  = doc.layers.add(); lBase.name  = "01-base";
    lBase.zOrder(ZOrderMethod.SENDTOBACK);

    // 矩形：top/left/w/h（top 为距画板顶部的距离，向下为正）
    function rect(top, left, w, h, fillHex, opacity, layer) {
        var r = doc.pathItems.rectangle(top, left, w, h);
        r.filled = true;
        r.stroked = false;
        r.fillColor = rgb(fillHex);
        if (opacity) r.opacity = opacity;
        r.layer = layer || lShape;
        return r;
    }

    // 椭圆：cx/cy 为圆心
    function ellipse(cx, cy, rx, ry, fillHex, opacity, layer) {
        var e = doc.pathItems.ellipse(cy - ry, cx - rx, rx * 2, ry * 2);
        e.filled = true;
        e.stroked = false;
        e.fillColor = rgb(fillHex);
        if (opacity) e.opacity = opacity;
        e.layer = layer || lShape;
        return e;
    }

    // 描边圆
    function ring(cx, cy, r, colorHex, weight, layer) {
        var e = doc.pathItems.ellipse(cy - r, cx - r, r * 2, r * 2);
        e.filled = false;
        e.stroked = true;
        e.strokeColor = rgb(colorHex);
        e.strokeWidth = weight;
        e.layer = layer || lBase;
        return e;
    }

    function text(str, left, top, size, font, colorHex, tracking, leading, layer) {
        var t = doc.textFrames.add();
        t.contents = str;
        t.font = font;
        t.size = size;
        t.fillColor = rgb(colorHex);
        if (tracking) t.tracking = tracking;
        if (leading) t.leading = leading;
        t.left = left;
        t.top = top;
        t.layer = layer || lType;
        return t;
    }

    // ---- 画板背景 ----
    var bgRect = doc.pathItems.rectangle(0, 0, W, H);
    bgRect.filled = true;
    bgRect.stroked = false;
    bgRect.fillColor = rgb(PAPER);
    bgRect.name = "background";

    // ---- 右上角品牌标识 ----
    rect(52, 1144, 56, 44, BLUE);
    rect(66, 1164, 16, 16, PAPER);            // 标识中的"缺口"

    // ---- 主标题（左侧）----
    text("Design", 80, 560, 132, "HelveticaNeue-Bold", INK,  -40);
    text("System", 80, 428, 132, "HelveticaNeue-Bold", BLUE, -40);
    rect(404, 80, 176, 7, CORAL);

    // ---- 副文案 ----
    text(
        "A living repository for vector source files,\r" +
        "design tokens and every exported asset.\r" +
        "Everything below is real, editable artwork.",
        80, 372, 21, "HelveticaNeue-Light", MUTED, 8, 32
    );

    // ---- 右侧主视觉：同心圆构成 ----
    var cx = 985, cy = 400;
    ring(cx, cy, 250, LINE, 2);          // 外圈细描边
    ellipse(cx, cy, 118, 118, BLUE);      // 主蓝实心
    ellipse(cx, cy, 62, 62, PAPER);       // 纸色留白
    ellipse(cx, cy, 20, 20, CORAL);       // 中心橙点

    // 三个卫星圆：青、黄、深墨
    ellipse(cx - 186, cy + 168, 34, 34, TEAL);
    ellipse(cx + 190, cy + 150, 26, 26, AMBER);
    ellipse(cx + 172, cy - 176, 44, 44, INK);

    // 横贯画面的淡色带
    rect(214, 640, 670, 22, INK, 8, lBase);

    // ---- 顶部栏与底部信息条 ----
    text("DESIGN STUDIO", 80, 62, 17, "HelveticaNeue-Bold", INK, 220);

    rect(118, 80, 1120, 1.5, LINE, null, lBase);
    text("FEIXIANGLHY / DESIGN-STUDIO", 80, 92, 14, "HelveticaNeue-Medium", INK, 180);
    text("SVG · AI · PNG", 990, 92, 14, "HelveticaNeue-Medium", MUTED, 180);
    text("v1.0", 1148, 92, 14, "HelveticaNeue-Bold", CORAL, 100);

    // ---- 保存 ----
    var outPath = new File("~/WorkBuddy/2026-12-27-16-15-07/design-studio/source/design-studio-cover.ai");
    doc.saveAs(outPath);

    return "OK pathItems=" + doc.pathItems.length +
           " textFrames=" + doc.textFrames.length +
           " layers=" + doc.layers.length +
           " saved=" + outPath.fsName;
})();

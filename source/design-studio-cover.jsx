// design-studio-cover.jsx
// 在 Adobe Illustrator 中绘制品牌封面，输出可编辑 .ai。
// 由 WorkBuddy 通过 Illustrator MCP（adobe-shim / extendscript 后端）运行。
//
// ⚠️ Illustrator 31.0.1（2027）关键限制（实测）：
//   1. ExtendScript 沙箱中 **SVG/PNG 导出 API 已移除**：
//      doc.saveSVG / doc.exportAsPNG / SVGOptions / PNGSaveOptions 全部不存在。
//      但 doc.saveAs(.ai)、EPSSaveOptions、PDFSaveOptions 仍可用。
//   2. adobe-shim **每次调用都新起一个 Illustrator 实例**，
//      所以打开/绘制/保存必须在同一个脚本进程内完成，
//      跨调用会得到 "No document open"。
//   3. 不要用 app.open()（31.0.1 会弹模态框卡死到 120s 超时）。
//   4. doc.rectangles / doc.ellipses 集合不存在；
//      pathItems.rectangle(top,left,w,h) / pathItems.ellipse(...) 是方法，
//      参数顺序为 top/left/w/h；pathItems.add() 需配 setEntirePath，无 setPoints。
//
// 导出策略（2027 适配）：
//   .ai  → 本脚本 saveAs 直接生成
//   .svg → 由 build-svg.js 生成（纯文本，与 Illustrator 无关）
//   .png → sips 从 SVG 转换

(function () {
    var W = 1280, H = 800;
    var BASE = "~/WorkBuddy/2026-12-27-16-15-07/design-studio";

    // ---- 品牌色板 ----
    var INK = "#12141C", PAPER = "#F4F1EA", BLUE = "#2B5CE6", TEAL = "#12B5A5";
    var CORAL = "#FF6B4A", AMBER = "#F5B82E", MUTED = "#8A8F9C", LINE = "#D8D3C8";

    function rgb(hex) {
        var c = new RGBColor();
        c.red   = parseInt(hex.substr(1, 2), 16);
        c.green = parseInt(hex.substr(3, 2), 16);
        c.blue  = parseInt(hex.substr(5, 2), 16);
        return c;
    }

    var log = [];
    var doc = app.documents.add(DocumentColorSpace.RGB, W, H);

    // 图层：自下而上 01-base / 02-shapes / 03-type
    var lType  = doc.layers.add(); lType.name  = "03-type";
    var lShape = doc.layers.add(); lShape.name = "02-shapes";
    var lBase  = doc.layers.add(); lBase.name  = "01-base";
    lBase.zOrder(ZOrderMethod.SENDTOBACK);

    function rect(top, left, w, h, fillHex, opacity, layer) {
        var r = doc.pathItems.rectangle(top, left, w, h);
        r.filled = true; r.stroked = false;
        r.fillColor = rgb(fillHex);
        if (opacity) r.opacity = opacity;
        r.layer = layer || lShape;
        return r;
    }
    function ellipse(cx, cy, rx, ry, fillHex, opacity, layer) {
        var e = doc.pathItems.ellipse(cy - ry, cx - rx, rx * 2, ry * 2);
        e.filled = true; e.stroked = false;
        e.fillColor = rgb(fillHex);
        if (opacity) e.opacity = opacity;
        e.layer = layer || lShape;
        return e;
    }
    function ring(cx, cy, r, colorHex, weight, layer) {
        var e = doc.pathItems.ellipse(cy - r, cx - r, r * 2, r * 2);
        e.filled = false; e.stroked = true;
        e.strokeColor = rgb(colorHex);
        e.strokeWidth = weight;
        e.layer = layer || lBase;
        return e;
    }
    function text(str, left, top, size, font, colorHex, tracking, leading, layer) {
        var t = doc.textFrames.add();
        t.contents = str;
        t.font = font; t.size = size;
        t.fillColor = rgb(colorHex);
        if (tracking) t.tracking = tracking;
        if (leading) t.leading = leading;
        t.left = left; t.top = top;
        t.layer = layer || lType;
        return t;
    }

    // ---- 背景 ----
    var bg = doc.pathItems.rectangle(0, 0, W, H);
    bg.filled = true; bg.stroked = false;
    bg.fillColor = rgb(PAPER);
    bg.name = "background";

    // ---- 右上品牌标识 ----
    rect(52, 1144, 56, 44, BLUE);
    rect(66, 1164, 16, 16, PAPER);

    // ---- 主标题 ----
    text("Design", 80, 300, 132, "HelveticaNeue-Bold", INK,  -40);
    text("System", 80, 432, 132, "HelveticaNeue-Bold", BLUE, -40);
    rect(470, 80, 176, 7, CORAL);

    // ---- 副文案 ----
    text("A living repository for vector source files, design tokens and every exported asset. Everything below is real, editable artwork.",
         80, 508, 21, "HelveticaNeue-Light", MUTED, 8, 32, lType);

    // ---- 主视觉：同心圆 ----
    var cx = 985, cy = 400;
    ring(cx, cy, 250, LINE, 2);
    ellipse(cx, cy, 118, 118, BLUE);
    ellipse(cx, cy, 62, 62, PAPER);
    ellipse(cx, cy, 20, 20, CORAL);
    ellipse(cx - 186, cy + 168, 34, 34, TEAL);
    ellipse(cx + 190, cy + 150, 26, 26, AMBER);
    ellipse(cx + 172, cy - 176, 44, 44, INK);

    // ---- 背景色带与分隔线 ----
    rect(214, 640, 670, 22, INK, 8, lBase);
    rect(110, 80, 1120, 1.5, LINE, null, lBase);
    rect(690, 80, 1120, 1.5, LINE, null, lBase);

    // ---- 页眉页脚 ----
    text("DESIGN STUDIO", 80, 62, 17, "HelveticaNeue-Bold", INK, 220);
    text("FEIXIANGLHY / DESIGN-STUDIO", 80, 712, 14, "HelveticaNeue-Medium", INK, 180);
    text("SVG · AI · PNG", 990, 712, 14, "HelveticaNeue-Medium", MUTED, 180);
    text("v1.0", 1148, 712, 14, "HelveticaNeue-Bold", CORAL, 100);

    log.push("绘制完成: pathItems=" + doc.pathItems.length +
             " textFrames=" + doc.textFrames.length +
             " layers=" + doc.layers.length);

    // ---- 保存 .ai（2027 下唯一可用的保存路径）----
    var aiPath = new File(BASE + "/source/design-studio-cover.ai");
    doc.saveAs(aiPath);
    log.push("已保存 AI: " + aiPath.fsName + " (" + aiPath.length + " bytes)");

    return log.join("\n");
})();

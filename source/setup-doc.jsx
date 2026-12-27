// setup-doc.jsx — 只负责新建文档与图层，几何绘制交给 MCP 绘图工具
(function () {
    var W = 1280, H = 800;
    while (app.documents.length > 0) {
        try { app.documents[0].close(SaveOptions.DONOTSAVECHANGES); } catch (e) { break; }
    }
    var doc = app.documents.add(DocumentColorSpace.RGB, W, H);
    doc.layers.add().name = "03-type";
    doc.layers.add().name = "02-shapes";
    doc.layers.add().name = "01-base";
    doc.layers.getByName("01-base").zOrder(ZOrderMethod.SENDTOBACK);
    var out = new File("~/WorkBuddy/2026-12-27-16-15-07/design-studio/source/design-studio-cover.ai");
    doc.saveAs(out);
    return "doc ready: " + out.fsName + " layers=" + doc.layers.length;
})();

// _saveas.jsx — 验证 saveAs 能否输出 SVG / PNG
(function () {
    var log = [];
    var d = app.documents.add(DocumentColorSpace.RGB, 200, 200);
    var r = d.pathItems.rectangle(30, 30, 120, 80);
    r.filled = true; r.stroked = false;
    var c = new RGBColor(); c.red = 43; c.green = 92; c.blue = 230;
    r.fillColor = c;

    var tmp = Folder("~/Library/Caches");
    if (!tmp.exists) tmp.create();

    // A. saveAs SVG（扩展名决定格式）
    try {
        var f = new File(tmp.fsName + "/_p1.svg");
        d.saveAs(f);
        log.push("saveAs(.svg) 成功, exists=" + f.exists + " size=" + (f.exists ? f.length : 0));
    } catch (e) {
        log.push("saveAs(.svg) 抛错: " + String(e).slice(0, 120));
    }

    // B. saveAs PNG
    try {
        var f2 = new File(tmp.fsName + "/_p2.png");
        d.saveAs(f2);
        log.push("saveAs(.png) 成功, exists=" + f2.exists + " size=" + (f2.exists ? f2.length : 0));
    } catch (e) {
        log.push("saveAs(.png) 抛错: " + String(e).slice(0, 120));
    }

    // C. 枚举 SaveType
    try {
        var st = [];
        for (var s in SaveOptions) { }
        log.push("SaveOptions 可枚举: " + Object.keys ? "(见下)" : "");
    } catch (e) {}

    // D. 试 app.saveAsSVG / app.saveAsPNG 之类
    var appNames = ["saveAsSVG", "saveAsPNG", "exportSVGFile", "exportPNGFile", "saveSVGFile"];
    for (var i = 0; i < appNames.length; i++) {
        log.push("app." + appNames[i] + " = " + typeof app[appNames[i]]);
    }

    // E. 检查 EPSSaveOptions 能否用（EPS 导出可能还在）
    try {
        var eo = new EPSSaveOptions();
        log.push("EPSSaveOptions 可用, epsOption=" + eo.epsOption);
    } catch (e) {
        log.push("EPSSaveOptions 失败: " + e);
    }

    // F. 检查 PDF
    try {
        var po = new PDFSaveOptions();
        log.push("PDFSaveOptions 可用");
    } catch (e) {
        log.push("PDFSaveOptions 失败: " + e);
    }

    return log.join("\n");
})();

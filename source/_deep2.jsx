// _deep2.jsx — 用 ExtendScript 兼容方式穷举导出入口
(function () {
    var log = [];
    var d = app.documents.add(DocumentColorSpace.RGB, 200, 200);
    var r = d.pathItems.rectangle(20, 20, 100, 100);
    r.filled = true; r.stroked = false;

    // 1. 用 for...in 遍历 doc（会枚举到原型上的可枚举属性）
    var hits = [];
    for (var p in d) {
        var l = String(p).toLowerCase();
        if (l.indexOf("svg") >= 0 || l.indexOf("png") >= 0 ||
            l.indexOf("export") >= 0 || l.indexOf("save") >= 0) {
            hits.push(p + "=" + typeof d[p]);
        }
    }
    log.push("doc 可枚举成员: " + (hits.length ? hits.join(", ") : "(无)"));

    // 2. 逐个试探候选名（用 in 判断存在性）
    var cands = ["saveSVG", "exportSVGFile", "exportAsSVG", "exportSVG",
                 "exportAsPNG", "exportPNGFile", "saveEPS", "savePDF", "saveAI",
                 "svgOptions", "pngOptions", "exportOptions"];
    var found = [];
    for (var i = 0; i < cands.length; i++) {
        if (cands[i] in d) found.push(cands[i] + "(in=true,type=" + typeof d[cands[i]] + ")");
    }
    log.push("in 判定存在: " + (found.length ? found.join(", ") : "(无)"));

    // 3. 直接调用试探，看抛什么错
    function probe(label, fn) {
        try { log.push(label + " => " + fn()); }
        catch (e) { log.push(label + " => 抛错: " + String(e).slice(0, 70)); }
    }
    probe("doc.saveSVG 调用", function () {
        var f = new File("~/Library/Caches/_probe.svg");
        d.saveSVG(f);
        return "成功";
    });
    probe("doc.exportAsPNG 调用", function () {
        var fo = new Folder("~/Library/Caches");
        var po = new PNGSaveOptions();
        d.exportAsPNG(fo, "_probe", false, ExportType.PNG, po, 1);
        return "成功";
    });
    probe("new PNGSaveOptions()", function () {
        var po = new PNGSaveOptions();
        return "成功, artboardClipping=" + po.artboardClipping;
    });
    probe("new SVGOptions()", function () {
        var so = new SVGOptions();
        return "成功";
    });

    return log.join("\n");
})();

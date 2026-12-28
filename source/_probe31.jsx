// probe31.jsx — 检查 Illustrator 31.0.1 的文档与集合 API
(function () {
    var log = [];
    log.push("app.documents.length = " + app.documents.length);
    for (var i = 0; i < app.documents.length; i++) {
        var d = app.documents[i];
        log.push("  doc[" + i + "] name=" + d.name + " saved=" + d.saved +
                 " layers=" + d.layers.length +
                 " pathItems=" + d.pathItems.length +
                 " textFrames=" + d.textFrames.length);
        for (var j = 0; j < d.layers.length; j++) {
            log.push("    layer: " + d.layers[j].name);
        }
    }
    log.push("app.activeDocument = " + (app.activeDocument ? app.activeDocument.name : "null"));

    // 新版是否有 doc.rectangles
    if (app.documents.length > 0) {
        var d0 = app.documents[0];
        try { log.push("doc.rectangles = " + (d0.rectangles ? d0.rectangles.length : "undefined")); }
        catch (e) { log.push("doc.rectangles throws: " + e.message); }
        try { log.push("doc.ellipses = " + (d0.ellipses ? d0.ellipses.length : "undefined")); }
        catch (e) { log.push("doc.ellipses throws: " + e.message); }
        try { log.push("doc.graphicItems = " + d0.graphicItems.length); }
        catch (e) { log.push("doc.graphicItems throws: " + e.message); }
    }
    return log.join("\n");
})();

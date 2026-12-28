// probe-open.jsx — 打开 .ai 后立刻在同一进程内读取，验证是否跨进程丢状态
(function () {
    var log = [];
    var src = new File("~/WorkBuddy/2026-12-27-16-15-07/design-studio/source/design-studio-cover.ai");

    log.push("文件存在: " + src.exists);
    var d = app.open(src);
    log.push("open 返回: " + (d ? d.name : "null"));
    log.push("同进程内 documents.length = " + app.documents.length);
    log.push("activeDocument = " + (app.activeDocument ? app.activeDocument.name : "null"));
    if (d) {
        log.push("  layers=" + d.layers.length + " pathItems=" + d.pathItems.length + " textFrames=" + d.textFrames.length);
        for (var i = 0; i < d.layers.length; i++) log.push("  layer: " + d.layers[i].name);
    }
    return log.join("\n");
})();

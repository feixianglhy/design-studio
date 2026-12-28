// _min.jsx — 最小可用性测试：只做 documents.add 并返回
(function () {
    var log = [];
    try {
        log.push("docs before = " + app.documents.length);
        var d = app.documents.add(DocumentColorSpace.RGB, 1280, 800);
        log.push("documents.add OK: " + d.name);
        log.push("docs after = " + app.documents.length);
    } catch (e) {
        log.push("documents.add FAILED: " + e);
    }
    return log.join("\n");
})();

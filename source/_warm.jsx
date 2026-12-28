// _warm.jsx — 探测：脚本执行时扩展是否已就绪
(function () {
    var log = [];
    log.push("version = " + app.version);
    log.push("typeof app.preferences = " + typeof app.preferences);

    // ScriptingSupport 提供的核心对象探测
    var probes = {
        "doc.pathItems": null, "doc.textFrames": null, "doc.layers": null,
        "app.activeDocument": null
    };

    // 用文档对象探测导出相关
    var d = app.documents.add(DocumentColorSpace.RGB, 100, 100);
    var checks = ["saveSVG", "exportAsPNG", "saveAs", "exportSelection"];
    for (var i = 0; i < checks.length; i++) {
        log.push("doc." + checks[i] + " = " + typeof d[checks[i]]);
    }

    // 枚举构造器是否可用（用 try 逐个试，不预设存在）
    var ctors = ["SVGOptions", "PNGSaveOptions", "EPSSaveOptions", "PDFSaveOptions",
                 "PPIOptions", "GIFSaveOptions", "JPEGSaveOptions", "TIFFSaveOptions"];
    var okCtors = [];
    for (var j = 0; j < ctors.length; j++) {
        try {
            var o = eval("new " + ctors[j] + "()");
            okCtors.push(ctors[j]);
        } catch (e) { }
    }
    log.push("可用构造器: " + (okCtors.length ? okCtors.join(", ") : "(全部不可用)"));

    // 枚举常量
    var consts = ["SVGProfile", "SVGCSSProperty", "SVGFontSubsetting", "SVGObjectIDCode",
                  "ExportType", "PNGSaveOptions", "SaveOptions"];
    var okConsts = [];
    for (var k = 0; k < consts.length; k++) {
        try { eval(consts[k]); okConsts.push(consts[k]); } catch (e) { }
    }
    log.push("可用常量: " + (okConsts.length ? okConsts.join(", ") : "(全部不可用)"));

    return log.join("\n");
})();

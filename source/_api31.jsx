// _api31.jsx — 探测 31.0.1 中 SVG 导出的真实 API
(function () {
    var log = [];
    var d = app.documents.add(DocumentColorSpace.RGB, 200, 200);

    // 1. 枚举 doc 上所有 svg 相关方法
    var docProps = [];
    for (var p in d) {
        var low = String(p).toLowerCase();
        if (low.indexOf("svg") >= 0 || low.indexOf("png") >= 0) {
            try { docProps.push(p + "=" + typeof d[p]); } catch (e) {}
        }
    }
    log.push("doc 上 svg/png 相关成员: " + (docProps.length ? docProps.join(", ") : "(无)"));

    // 2. 尝试构造 SVGOptions 的各种可能名称
    var ctorNames = ["SVGOptions", "SVGOptionsEnum", "SaveSVGOptions", "SVGExportOptions"];
    for (var i = 0; i < ctorNames.length; i++) {
        try {
            var o = eval("new " + ctorNames[i] + "()");
            var props = [];
            for (var q in o) { try { props.push(q + "=" + o[q]); } catch (e) {} }
            log.push(ctorNames[i] + " 构造成功, 属性: " + props.join(", "));
        } catch (e) {
            log.push(ctorNames[i] + " 失败: " + String(e).slice(0, 60));
        }
    }

    // 3. 全局对象里搜 SVG 相关
    var globals = [];
    for (var g in this) {
        var gl = String(g).toLowerCase();
        if (gl.indexOf("svg") >= 0) globals.push(g);
    }
    log.push("全局 SVG 相关: " + (globals.length ? globals.join(", ") : "(无)"));

    // 4. 试 doc.saveSVG 是否存在
    log.push("typeof doc.saveSVG = " + typeof d.saveSVG);
    log.push("typeof doc.exportSVG = " + typeof d.exportSVG);
    log.push("typeof doc.exportAsSVG = " + typeof d.exportAsSVG);

    return log.join("\n");
})();

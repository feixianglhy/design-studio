// _enum.jsx — 探测 31.0.1 的 SVG/PNG 相关枚举名与取值
(function () {
    var log = [];
    function tryEnum(label, names) {
        var got = [];
        for (var i = 0; i < names.length; i++) {
            var n = names[i];
            try {
                var v = eval(n);
                got.push(n + "=" + v);
            } catch (e) { /* 该枚举不存在 */ }
        }
        log.push(label + ": " + (got.length ? got.join(", ") : "(全部不存在)"));
    }

    tryEnum("SVGProfile", ["SVGProfile", "SVGProfileEnum"]);
    tryEnum("SVGCSSProperty", ["SVGCSSProperty", "SVGCSSPropertyEnum"]);
    tryEnum("SVGFontSubsetting", ["SVGFontSubsetting", "SVGFontSubsettingEnum"]);
    tryEnum("SVGObjectIDCode", ["SVGObjectIDCode", "SVGObjectIDCodeEnum"]);

    // 探测 doc.svgOptions 上实际有哪些属性
    var d = app.documents.add(DocumentColorSpace.RGB, 100, 100);
    try {
        var o = d.svgOptions;
        var props = [];
        for (var p in o) {
            try { props.push(p + "=" + o[p]); } catch (e) {}
        }
        log.push("doc.svgOptions 属性: " + props.join(", "));
    } catch (e) {
        log.push("doc.svgOptions 抛错: " + e);
    }

    try {
        var po = d.pngOptions;
        var pp = [];
        for (var q in po) {
            try { pp.push(q + "=" + po[q]); } catch (e) {}
        }
        log.push("doc.pngOptions 属性: " + pp.join(", "));
    } catch (e) {
        log.push("doc.pngOptions 抛错: " + e);
    }

    return log.join("\n");
})();

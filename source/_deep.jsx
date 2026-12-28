// _deep.jsx — 穷举 31.0.1 中所有可能的导出入口
(function () {
    var log = [];
    var d = app.documents.add(DocumentColorSpace.RGB, 200, 200);
    var r = d.pathItems.rectangle(20, 20, 100, 100);
    r.filled = true; r.stroked = false;

    // 1. 遍历 doc 的原型链，找所有含 svg/png/export/save 的成员
    var proto = Object.getPrototypeOf(d);
    var depth = 0;
    while (proto && depth < 6) {
        var names = Object.getOwnPropertyNames(proto);
        var hits = names.filter(function (n) {
            var l = n.toLowerCase();
            return l.indexOf("svg") >= 0 || l.indexOf("png") >= 0 ||
                   l.indexOf("export") >= 0 || l.indexOf("save") >= 0;
        });
        if (hits.length) log.push("proto[" + depth + "] " + proto.constructor.name + ": " + hits.join(", "));
        proto = Object.getPrototypeOf(proto);
        depth++;
    }

    // 2. app 对象上找
    var aproto = Object.getPrototypeOf(app);
    var ahits = [];
    var an = Object.getOwnPropertyNames(aproto).filter(function (n) {
        var l = n.toLowerCase();
        return l.indexOf("svg") >= 0 || l.indexOf("export") >= 0;
    });
    log.push("app proto: " + (an.length ? an.join(", ") : "(无)"));

    // 3. 试若干候选调用，看哪些真正存在
    var cands = ["saveSVG", "exportSVGFile", "exportAsSVG", "exportSVG",
                 "exportAsPNG", "exportPNGFile", "saveEPS", "savePDF", "saveAI"];
    for (var i = 0; i < cands.length; i++) {
        log.push("doc." + cands[i] + " -> " + typeof d[cands[i]]);
    }

    // 4. 试 app.executeMenuCommand 的 SVG 保存菜单（可能绕过 API 缺失）
    try {
        log.push("typeof app.executeMenuCommand = " + typeof app.executeMenuCommand);
    } catch (e) {}

    // 5. 检查 AIAssistant / 新的 action API
    var newApis = ["executeAction", "runAction", "invokeAction", "executeAICommand"];
    for (var j = 0; j < newApis.length; j++) {
        log.push("app." + newApis[j] + " -> " + typeof app[newApis[j]]);
    }

    return log.join("\n");
})();

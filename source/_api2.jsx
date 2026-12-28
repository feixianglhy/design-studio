// _api2.jsx — 探测 31.0.1 中可用的导出路径
(function () {
    var log = [];
    var d = app.documents.add(DocumentColorSpace.RGB, 200, 200);
    var r = d.pathItems.rectangle(20, 20, 100, 100);
    r.filled = true; r.stroked = false;

    // A. 探测 app / doc 上所有可能的导出入口
    var names = ["exportSVGFile", "exportSVG", "saveSVG", "exportAsSVG", "exportAs", "exportPNGFile"];
    for (var i = 0; i < names.length; i++) {
        log.push("doc." + names[i] + " = " + typeof d[names[i]]);
    }

    // B. app 级
    log.push("app.exportSVG = " + typeof app.exportSVG);
    log.push("app.exportFile = " + typeof app.exportFile);

    // C. 全局对象里的所有导出相关
    var g = [];
    for (var k in this) {
        var kl = String(k).toLowerCase();
        if (kl.indexOf("export") >= 0 || kl.indexOf("svg") >= 0) g.push(k);
    }
    log.push("全局导出相关: " + (g.length ? g.join(", ") : "(无)"));

    // D. try executeMenuCommand 走"导出为 SVG"菜单
    try {
        var menuId = app.menuItems.itemByName("SVG").subMenu.itemByName("保存为 SVG...");
        log.push("菜单项存在: " + menuId.name);
    } catch (e) {
        log.push("菜单查找失败(预期，菜单是本地化且嵌套深): " + String(e).slice(0,50));
    }

    // E. 检查 app.preferences 里能否读出偏好（用于未来脚本）
    try {
        var v = app.preferences.getBooleanPreference("ShowExternalJSXWarning");
        log.push("ShowExternalJSXWarning 当前值 = " + v);
    } catch (e) {
        log.push("读偏好失败: " + e);
    }

    return log.join("\n");
})();

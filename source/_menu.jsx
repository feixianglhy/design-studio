// _menu.jsx — 尝试用菜单命令导出，绕开被移除的 API
(function () {
    var log = [];
    var d = app.documents.add(DocumentColorSpace.RGB, 400, 300);
    var r = d.pathItems.rectangle(40, 40, 200, 120);
    r.filled = true; r.stroked = false;

    var tmp = Folder("~/Library/Caches");
    if (!tmp.exists) tmp.create();

    // 尝试 executeMenuCommand 走"存储为"菜单
    try {
        log.push("typeof app.executeMenuCommand = " + typeof app.executeMenuCommand);
    } catch (e) { log.push("executeMenuCommand 不可用: " + e); }

    // 尝试 app.getMenuItem / menuItems 遍历找 SVG 相关项
    try {
        var mi = app.menuItems;
        var found = [];
        function walk(items, depth) {
            if (depth > 3) return;
            for (var i = 0; i < items.length; i++) {
                var it = items[i];
                var nm = String(it.name || "");
                if (/SVG|PNG|存储为|另存|导出/i.test(nm)) found.push(nm);
                if (it.subMenu && it.subMenu.items) {
                    try { walk(it.subMenu.items, depth + 1); } catch (e) {}
                }
            }
        }
        walk(mi.items, 0);
        log.push("菜单中匹配项: " + (found.length ? found.slice(0, 15).join(" | ") : "(无)"));
    } catch (e) {
        log.push("菜单遍历失败: " + String(e).slice(0, 100));
    }

    // 试 Illustrator 2027 的新导出入口：app.exportFile / app.exportArtboards?
    var tryNames = ["exportFile", "exportArtboards", "exportToSVG", "exportToPNG",
                    "saveAsSVG", "saveAsPNG", "exportForScreens", "exportForscreens"];
    for (var i = 0; i < tryNames.length; i++) {
        log.push("app." + tryNames[i] + " = " + typeof app[tryNames[i]]);
    }

    // 检查 doc 的 saved 属性与 file 关联
    log.push("doc.saved = " + d.saved);
    try { log.push("doc.fullName = " + d.fullName); } catch (e) {}

    return log.join("\n");
})();

"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
export default function AppLayout({ children, menuEndpoints, menuLabels, }) {
    const [menus, setMenus] = useState({});
    useEffect(() => {
        const fetchAllMenus = async () => {
            const results = {};
            await Promise.all(Object.entries(menuEndpoints).map(async ([app, url]) => {
                try {
                    const res = await fetch(url);
                    const data = await res.json();
                    results[app] = data;
                }
                catch (err) {
                    console.error(`Failed to fetch menu for ${app}`, err);
                }
            }));
            setMenus(results);
        };
        fetchAllMenus();
    }, [menuEndpoints]);
    return (_jsxs("div", { style: { display: "flex" }, children: [_jsxs("aside", { style: { width: "220px", background: "#f0f0f0", padding: "1rem" }, children: [_jsx("h3", { children: "Shell Menu" }), Object.entries(menus).map(([app, menu]) => (_jsxs("div", { children: [_jsx("h4", { children: menuLabels[app] ?? app }), _jsx("ul", { children: menu.map((item) => (_jsx("li", { children: _jsx("a", { href: item.path, children: item.label }) }, item.path))) })] }, app)))] }), _jsx("main", { style: { flex: 1, padding: "1rem" }, children: children })] }));
}

"use client";
import React, { useEffect, useState } from "react";

type MenuItem = { label: string; path: string };

export default function AppLayout({
  children,
  menuEndpoints,
  menuLabels,
}: {
  children: React.ReactNode;
  menuEndpoints: Record<string, string>;
  menuLabels: Record<string, string>;
}) {
  const [menus, setMenus] = useState<Record<string, MenuItem[]>>({});

  useEffect(() => {
    const fetchAllMenus = async () => {
      const results: Record<string, MenuItem[]> = {};

      await Promise.all(
        Object.entries(menuEndpoints).map(async ([app, url]) => {
          try {
            const res = await fetch(url);
            const data = await res.json();
            results[app] = data;
          } catch (err) {
            console.error(`Failed to fetch menu for ${app}`, err);
          }
        })
      );

      setMenus(results);
    };

    fetchAllMenus();
  }, [menuEndpoints]);

  return (
    <div style={{ display: "flex" }}>
      <aside style={{ width: "220px", background: "#f0f0f0", padding: "1rem" }}>
        <h3>Shell Menu</h3>
        {Object.entries(menus).map(([app, menu]) => (
          <div key={app}>
            <h4>{menuLabels[app] ?? app}</h4>
            <ul>
              {menu.map((item) => (
                <li key={item.path}>
                  <a href={item.path}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>
      <main style={{ flex: 1, padding: "1rem" }}>{children}</main>
    </div>
  );
}

// utils/menu-config.ts
export function getMenuConfig(appName) {
    const isPortal = appName === "portal";
    const apps = isPortal
        ? process.env.NEXT_PUBLIC_MENU_CONFIG_APPS?.split(",").map((a) => a.trim()) || []
        : [appName ?? ""];
    const menuEndpoints = {};
    const menuLabels = {};
    apps.forEach((app) => {
        const endpointKey = `NEXT_PUBLIC_MENU_CONFIG_${app}`;
        const labelKey = `NEXT_PUBLIC_MENU_LABEL_${app}`;
        const endpoint = process.env[endpointKey];
        const label = process.env[labelKey] || app;
        if (endpoint) {
            menuEndpoints[app] = endpoint;
            menuLabels[app] = label;
        }
    });
    return { menuEndpoints, menuLabels };
}

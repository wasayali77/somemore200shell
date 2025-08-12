// utils/menu-config.ts
// @ts-expect-error: third-party lib has wrong types

export function getMenuConfig(appName) {
  const isPortal = appName === "portal";

  let apps = [];
  if (isPortal) {
    console.log("is portal.....", process.env.NEXT_PUBLIC_MENU_CONFIG_APPS);
    // @ts-expect-error: third-party lib has wrong types
    apps = process.env.NEXT_PUBLIC_MENU_CONFIG_APPS?.split(",").map((a) =>
      a.trim()
    );
    console.log("apps", apps);
  } else {
    apps = [appName];
    console.log("else....", apps);
  }
  const allEndpoints = JSON.parse(
    process.env.NEXT_PUBLIC_MENU_ENDPOINTS || "{}"
  );
  const allLabels = JSON.parse(process.env.NEXT_PUBLIC_MENU_LABELS || "{}");

  const menuEndpoints = {};
  const menuLabels = {};

  apps.forEach((app) => {
    if (allEndpoints[app]) {
    // @ts-expect-error: third-party lib has wrong types
      menuEndpoints[app] = allEndpoints[app];
    // @ts-expect-error: third-party lib has wrong types
      menuLabels[app] = allLabels[app] || app; // fallback to key name
    }
  });

  return { menuEndpoints, menuLabels };
}

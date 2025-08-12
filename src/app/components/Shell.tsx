// // src/app/components/ClientLayout.tsx
// "use client";

// import { useEffect, useState } from "react";
// import ShellLayout from "../layouts/ShellLayout";

// export default function ClientLayout({ children }: { children: React.ReactNode }) {
//   const [appName, setAppName] = useState<string | null>(null);

//   useEffect(() => {
//     const currentUrl = window.location.origin;
//     const appUrl = process.env.NEXT_PUBLIC_BASE_URL;
//     const envAppName = process.env.NEXT_PUBLIC_APP_NAME;

//     if (currentUrl === appUrl) {
//       setAppName(envAppName ?? "");
//     } else {
//       setAppName("portal");
//     }
//   }, []);

//   if (!appName) return null; // or loading indicator
//   return <ShellLayout appName={appName}>{children}</ShellLayout>;
// }

// layout.tsx
import AppLayout from "../layouts/AppLayout";
import { getMenuConfig } from "../utils/menu-config";
import { ReactNode } from "react";

export default function Shell({
  children,
  app,
}: {
  children: ReactNode;
  app: string | null;
}) {
  const { menuEndpoints, menuLabels } = getMenuConfig(app);

  return (
    <AppLayout menuEndpoints={menuEndpoints} menuLabels={menuLabels}>
      {children}
    </AppLayout>
  );
}

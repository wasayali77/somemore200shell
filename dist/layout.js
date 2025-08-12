import { jsx as _jsx } from "react/jsx-runtime";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
// import { useEffect, useState } from "react";
const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});
const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});
// src/app/layout.tsx
import "./globals.css";
import Shell from "./components/Shell";
export const metadata = {
    title: "360 Portal",
    description: "Some description",
};
export default function RootLayout({ children, }) {
    // const [appName, setAppName] = useState<string | null>(null);
    // useEffect(() => {
    //   const currentUrl = window.location.origin;
    //   const appUrl = process.env.NEXT_PUBLIC_BASE_URL;
    //   const envAppName = process.env.NEXT_PUBLIC_APP_NAME;
    //   if (currentUrl === appUrl) {
    //     setAppName(envAppName ?? "");
    //   } else {
    //     setAppName("portal");
    //   }
    // }, []);
    return (_jsx("html", { lang: "en", children: _jsx("body", { children: _jsx(Shell, { app: "portal", children: children }) }) }));
}

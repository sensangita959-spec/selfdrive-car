"use client";

import { usePathname } from "next/navigation";
import type { WebsiteSettings } from "@/types/database";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { DemoModeBanner } from "./DemoModeBanner";

interface SiteChromeProps {
  settings: WebsiteSettings;
  isDemo: boolean;
  children: React.ReactNode;
}

export function SiteChrome({ settings, isDemo, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-obsidian-900">
      <DemoModeBanner visible={isDemo} />
      <Header settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
    </div>
  );
}

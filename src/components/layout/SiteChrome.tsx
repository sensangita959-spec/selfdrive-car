"use client";

import { usePathname } from "next/navigation";
import type { WebsiteSettings } from "@/types/database";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

interface SiteChromeProps {
  settings: WebsiteSettings;
  isDemo: boolean;
  children: React.ReactNode;
}

export function SiteChrome({ settings, children }: SiteChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-main)] text-[var(--text-primary)] transition-colors duration-250">
      <Header settings={settings} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} />
      <FloatingWhatsApp whatsappNumber={settings.whatsapp_number} />
    </div>
  );
}

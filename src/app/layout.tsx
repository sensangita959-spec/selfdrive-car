import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getWebsiteSettings } from "@/lib/data";
import { SiteChrome } from "@/components/layout/SiteChrome";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getWebsiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: "SAASTA SELFDRIVE CAR RENTAL SERVICE | Starting from ₹1,500 / Day",
      template: "%s | SAASTA SELFDRIVE CAR RENTAL SERVICE",
    },
    description: settings.homepage_description,
    openGraph: {
      title: `SAASTA SELFDRIVE CAR RENTAL SERVICE — ${settings.homepage_headline}`,
      description: settings.homepage_description,
      type: "website",
      locale: "en_IN",
      siteName: "SAASTA SELFDRIVE CAR RENTAL SERVICE",
      images: [
        {
          url: "/images/Nexon/Sunlit White Tata Nexon Front View.png",
          width: 1200,
          height: 675,
          alt: "SAASTA SELFDRIVE CAR RENTAL SERVICE",
        },
      ],
    },
  };
}

export const dynamic = "force-dynamic";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data: settings, isDemo } = await getWebsiteSettings();

  return (
    <html lang="en" className={`${displayFont.variable} ${sansFont.variable}`}>
      <body className="min-h-screen antialiased">
        <SiteChrome settings={settings} isDemo={isDemo}>
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { getWebsiteSettings } from "@/lib/data";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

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

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var t = localStorage.getItem('saasta-theme');
    var root = document.documentElement;
    if (t === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
    }
  } catch (e) {}
})();
`;

export async function generateMetadata(): Promise<Metadata> {
  const { data: settings } = await getWebsiteSettings();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.saastaselfdrive.com";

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
    <html
      lang="en"
      suppressHydrationWarning
      className={`${displayFont.variable} ${sansFont.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <SiteChrome settings={settings} isDemo={isDemo}>
            {children}
          </SiteChrome>
        </ThemeProvider>
      </body>
    </html>
  );
}

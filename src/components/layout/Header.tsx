"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Moon, Sun, X } from "lucide-react";
import type { WebsiteSettings } from "@/types/database";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { useTheme } from "@/components/theme/ThemeProvider";

interface HeaderProps {
  settings: WebsiteSettings;
}

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Available Cars", href: "/cars" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header({ settings }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { theme, mounted, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hidden 7-click-within-5s admin shortcut trigger
  const clickTimestampsRef = useRef<number[]>([]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const now = Date.now();
    const recent = clickTimestampsRef.current.filter((t) => now - t <= 5000);
    recent.push(now);
    clickTimestampsRef.current = recent;

    if (recent.length >= 7) {
      e.preventDefault();
      clickTimestampsRef.current = [];
      setMobileOpen(false);
      router.push("/admin/login");
      return;
    }

    if (pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const brandTitle =
    !settings.showroom_name ||
    settings.showroom_name === "PRIME MOTORS" ||
    settings.showroom_name === "AURELIA MOTORS"
      ? "SAASTA"
      : settings.showroom_name;

  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const isLight = mounted && theme === "light";
  const themeTooltip = isLight ? "Switch to Dark Mode" : "Switch to Light Mode";

  return (
    <header
      style={{
        backgroundColor: scrolled ? "var(--header-scrolled)" : "var(--header-bg)",
      }}
      className={`sticky top-0 z-50 border-b backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? "border-[var(--border-gold)] shadow-lg"
          : "border-[var(--border-subtle)]"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* LEFT: SAASTA LOGO */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="group flex min-w-0 select-none items-center gap-2.5 touch-manipulation focus:outline-none sm:gap-3"
          aria-label={`${brandTitle} Selfdrive Car Rental Service Home`}
        >
          {settings.logo_url ? (
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[var(--border-gold)] bg-[var(--bg-secondary)]">
              <Image
                src={settings.logo_url}
                alt={brandTitle}
                fill
                sizes="40px"
                className="object-contain p-1"
              />
            </div>
          ) : (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#D9BB62]/55 bg-gradient-to-br from-[#151515] to-[#080808] shadow-[0_0_20px_rgba(217,187,98,0.18)] transition-transform duration-200 group-hover:scale-105">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                  stroke="#D9BB62"
                  strokeWidth="1.5"
                />
                <path
                  d="M12.5 22.5C12.5 24 14.5 25 18 25C21.5 25 23.5 23.8 23.5 21.8C23.5 19.8 21.5 19 18 18C14.5 17 12.8 16.1 12.8 14.2C12.8 12.2 14.8 11 18 11C21.2 11 23 12 23 13.5"
                  stroke="#EFE09B"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          )}
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-display text-lg font-semibold tracking-[0.2em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--gold-accent)] sm:text-xl">
              {brandTitle}
            </span>
            <span className="truncate text-[8px] uppercase tracking-[0.2em] text-[var(--gold-accent)] sm:text-[10px]">
              SELFDRIVE CAR RENTAL SERVICE
            </span>
          </div>
        </Link>

        {/* CENTER: Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-sm font-medium tracking-wide transition-colors ${
                  active
                    ? "text-[var(--gold-accent)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-gold-gradient"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: Theme Toggle + WhatsApp Concierge + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* Dark/Light Mode Toggle (immediately before WhatsApp Concierge) */}
          <button
            type="button"
            onClick={toggleTheme}
            title={themeTooltip}
            aria-label={themeTooltip}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-gold)] bg-[var(--bg-secondary)] text-[var(--gold-accent)] transition-all duration-200 hover:scale-105 hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-[#D9BB62]/50"
          >
            {isLight ? (
              <Sun className="h-4 w-4 transition-transform duration-200" />
            ) : (
              <Moon className="h-4 w-4 transition-transform duration-200" />
            )}
          </button>

          {/* Desktop WhatsApp Concierge */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold transition-all duration-200 hover:scale-[1.02] hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#D9BB62]/60 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Concierge</span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-primary)] transition hover:border-[var(--border-gold)] lg:hidden"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-main)]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="space-y-2 px-4 py-5">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active
                        ? "border border-[var(--border-gold)] bg-[#D9BB62]/15 text-[var(--gold-accent)]"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Concierge</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

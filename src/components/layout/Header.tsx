"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, X } from "lucide-react";
import type { WebsiteSettings } from "@/types/database";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hidden 7-click-within-5s admin shortcut trigger (persists across route changes)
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

  const whatsappHref = buildGeneralWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.showroom_name}! I would like to connect with a showroom specialist.`
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-obsidian-950/90 shadow-lg backdrop-blur-xl"
          : "border-b border-white/[0.05] bg-obsidian-950/65 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Showroom Logo (Normal click -> Home, 7 clicks within 5s -> Admin Login) */}
        <Link
          href="/"
          onClick={handleLogoClick}
          className="group flex select-none items-center gap-3 touch-manipulation focus:outline-none"
          aria-label={`${settings.showroom_name} Home`}
        >
          {settings.logo_url ? (
            <div className="relative h-10 w-10 overflow-hidden rounded-lg border border-gold-500/40 bg-obsidian-900">
              <Image
                src={settings.logo_url}
                alt={settings.showroom_name}
                fill
                sizes="40px"
                className="object-contain p-1"
              />
            </div>
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/45 bg-gradient-to-br from-obsidian-800 to-obsidian-950 shadow-[0_0_20px_rgba(201,168,76,0.18)] transition-transform duration-200 group-hover:scale-105">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                className="h-6 w-6"
                aria-hidden="true"
              >
                <path
                  d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
                  stroke="#C9A84C"
                  strokeWidth="1.5"
                />
                <path
                  d="M11 24L18 10L25 24M13.5 19.5H22.5"
                  stroke="#F0D98D"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-display text-lg font-semibold tracking-[0.22em] text-ivory-50 transition-colors group-hover:text-gold-300 sm:text-xl">
              {settings.showroom_name}
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-gold-400/80">
              Private Automotive Gallery
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main Navigation">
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
                  active ? "text-gold-300" : "text-ivory-200/80 hover:text-ivory-50"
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

        {/* Desktop WhatsApp CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-gold-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp Concierge</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-ivory-100 transition hover:border-gold-500/50 lg:hidden"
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
            className="overflow-hidden border-t border-white/10 bg-obsidian-950/95 backdrop-blur-xl lg:hidden"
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
                        ? "border border-gold-500/35 bg-gold-500/10 text-gold-300"
                        : "text-ivory-200 hover:bg-white/[0.05] hover:text-ivory-50"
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold"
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

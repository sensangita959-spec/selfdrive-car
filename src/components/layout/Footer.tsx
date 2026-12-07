import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { WebsiteSettings } from "@/types/database";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  settings: WebsiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-obsidian-950 text-ivory-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-gold-500/45 bg-obsidian-900">
                <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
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
              <span className="font-display text-xl font-semibold tracking-[0.2em] text-ivory-50">
                {settings.showroom_name}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-ivory-300/70">
              Curated certified luxury, exotic, and collector-grade motorcars presented with complete transparency and private concierge service.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-ivory-200 transition hover:border-gold-500/60 hover:text-gold-300"
                >
                  FB
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-ivory-200 transition hover:border-gold-500/60 hover:text-gold-300"
                >
                  IG
                </a>
              )}
              {settings.youtube_url && (
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-xs font-semibold text-ivory-200 transition hover:border-gold-500/60 hover:text-gold-300"
                >
                  YT
                </a>
              )}
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Showroom Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/" className="text-ivory-200/80 transition hover:text-gold-300">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cars" className="text-ivory-200/80 transition hover:text-gold-300">
                  Available Cars
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-ivory-200/80 transition hover:text-gold-300">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ivory-200/80 transition hover:text-gold-300">
                  Contact & Private Viewing
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Concierge Desk
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-ivory-200/80">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <a
                  href={`tel:${settings.phone_number.replace(/[^\d+]/g, "")}`}
                  className="transition hover:text-gold-300"
                >
                  {settings.phone_number}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold-300"
                >
                  WhatsApp Direct: {settings.whatsapp_number}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <a
                  href={`mailto:${settings.email}`}
                  className="break-all transition hover:text-gold-300"
                >
                  {settings.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
              Gallery & Hours
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-ivory-200/80">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <div>
                  <p>{settings.address}</p>
                  {settings.google_maps_url && (
                    <a
                      href={settings.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-medium text-gold-400 underline underline-offset-4 hover:text-gold-300"
                    >
                      Open in Google Maps
                    </a>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <p>{settings.opening_hours}</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-ivory-300/60 sm:flex-row">
          <p>
            © {currentYear} {settings.showroom_name}. All rights reserved.
          </p>
          <p>
            Vehicle availability and booking confirmations are finalized directly through our showroom concierge.
          </p>
        </div>
      </div>
    </footer>
  );
}

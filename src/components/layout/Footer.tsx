import Link from "next/link";
import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import type { WebsiteSettings } from "@/types/database";
import {
  BUSINESS_LOCATION_NAME,
  BUSINESS_MAPS_EMBED_URL,
  BUSINESS_MAPS_SHARE_URL,
} from "@/lib/demo-data";
import { buildGeneralWhatsAppUrl, buildTelHref } from "@/lib/whatsapp";

interface FooterProps {
  settings: WebsiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const telHref = buildTelHref(settings.phone_number || settings.whatsapp_number);
  const directionsUrl = settings.google_maps_url || BUSINESS_MAPS_SHARE_URL;
  const displayAddress =
    settings.address || `${BUSINESS_LOCATION_NAME}, Siliguri, West Bengal`;

  return (
    <footer className="border-t border-[#D9BB62]/25 bg-[#062D4D] text-[#D6D6D6]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* A. BRAND */}
          <div className="space-y-4 lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D9BB62]/60 bg-[#042038]">
                <svg viewBox="0 0 36 36" fill="none" className="h-6 w-6" aria-hidden="true">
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
              <div className="flex flex-col">
                <span className="font-display text-xl font-semibold tracking-[0.2em] text-white">
                  SAASTA
                </span>
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#D9BB62]">
                  SELFDRIVE CAR RENTAL SERVICE
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#D6D6D6]/85">
              Your trusted destination for affordable, comfortable and reliable self-drive car rentals. Quality cars at low prices.
            </p>
          </div>

          {/* B. QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BB62]">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/" className="text-white/85 transition hover:text-[#D9BB62]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/cars" className="text-white/85 transition hover:text-[#D9BB62]">
                  Available Cars
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white/85 transition hover:text-[#D9BB62]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/85 transition hover:text-[#D9BB62]">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/#enquiry-section"
                  className="text-white/85 transition hover:text-[#D9BB62]"
                >
                  Book Your Car
                </Link>
              </li>
            </ul>
          </div>

          {/* C. CONTACT & E. OPERATING HOURS */}
          <div className="space-y-6 lg:col-span-3">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BB62]">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BB62]" />
                  <a href={telHref} className="text-white transition hover:text-[#D9BB62]">
                    {settings.whatsapp_number}
                  </a>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BB62]" />
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white transition hover:text-[#D9BB62]"
                  >
                    WhatsApp: {settings.whatsapp_number}
                  </a>
                </li>
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={telHref}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D9BB62]/60 bg-[#042038] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D9BB62] transition hover:bg-[#D9BB62] hover:text-[#080808]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>CALL NOW</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-gold-gradient px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#080808] transition hover:opacity-95"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WHATSAPP</span>
                </a>
              </div>
            </div>

            <div className="border-t border-white/15 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BB62]">
                Operating Hours
              </h3>
              <div className="mt-3 flex items-start gap-3 text-sm text-[#D6D6D6]">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BB62]" />
                <p>{settings.opening_hours || "Contact us for booking availability."}</p>
              </div>
            </div>
          </div>

          {/* D. BUSINESS LOCATION – GOOGLE MAPS EMBED */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D9BB62]">
              Business Location
            </h3>

            <div className="flex items-start gap-2.5 text-sm text-white/90">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BB62]" />
              <div>
                <p className="font-medium text-white">{displayAddress}</p>
                <p className="mt-0.5 text-xs text-[#B8B8B8]">
                  Exact pickup pin &amp; street address verified via Google Maps link.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/15 bg-[#042038]">
              <iframe
                src={BUSINESS_MAPS_EMBED_URL}
                title="SAASTA Selfdrive Car Rental Service Location Map"
                className="h-44 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] shadow-gold transition hover:opacity-95"
            >
              <Navigation className="h-4 w-4" />
              <span>GET DIRECTIONS</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Built by Half Byte */}
        <div className="mt-14 border-t border-white/15 pt-8 text-center">
          <p className="text-xs tracking-wide text-[#D6D6D6] sm:text-sm">
            © 2026 SAASTA SELFDRIVE CAR RENTAL SERVICE. All rights reserved.
          </p>
          <p className="mt-2 text-xs tracking-wide text-[#B8B8B8]">
            Built by <span className="font-semibold text-[#D9BB62]">Half Byte</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

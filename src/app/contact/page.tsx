import type { Metadata } from "next";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data";
import { GoogleEnquiryForm } from "@/components/contact/GoogleEnquiryForm";
import {
  BUSINESS_MAPS_EMBED_URL,
  BUSINESS_MAPS_SHARE_URL,
} from "@/lib/demo-data";
import { buildGeneralWhatsAppUrl, buildTelHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact & Booking Enquiry",
  description:
    "Contact SAASTA SELFDRIVE CAR RENTAL SERVICE on WhatsApp (+91 9239132843), call directly, get Google Maps directions, or open our booking enquiry form.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { data: settings } = await getWebsiteSettings();
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const telHref = buildTelHref(settings.phone_number || settings.whatsapp_number);
  const directionsUrl = settings.google_maps_url || BUSINESS_MAPS_SHARE_URL;

  return (
    <div className="bg-[var(--bg-main)] py-16 transition-colors duration-250 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-accent)]">
            SAASTA Selfdrive Desk
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-6xl">
            Contact &amp; Booking
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Reach us directly on phone or WhatsApp, view our pickup location on Google Maps, or open our booking enquiry form.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-card)] p-7 shadow-card">
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 text-[var(--gold-accent)]" />
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                  Phone &amp; WhatsApp
                </h2>
                <p className="mt-1 text-xl font-semibold text-[var(--text-primary)]">
                  {settings.whatsapp_number}
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold transition hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WHATSAPP US</span>
                  </a>
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-secondary)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold-accent)] transition hover:scale-[1.02]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>CALL NOW</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-[var(--gold-accent)]" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    Business Location
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                    {settings.address}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-secondary)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold-accent)] transition hover:scale-[1.02]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>GET DIRECTIONS</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-card">
            <iframe
              src={BUSINESS_MAPS_EMBED_URL}
              title="SAASTA Selfdrive Location on Google Maps"
              className="h-full min-h-[280px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="mt-12">
          <GoogleEnquiryForm />
        </div>
      </div>
    </div>
  );
}

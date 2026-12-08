import type { Metadata } from "next";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data";
import { GoogleEnquiryForm } from "@/components/contact/GoogleEnquiryForm";
import {
  BUSINESS_MAPS_EMBED_URL,
  BUSINESS_MAPS_SHARE_URL,
} from "@/lib/demo-data";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact & Booking Enquiry",
  description:
    "Contact SAASTA SELFDRIVE CAR RENTAL SERVICE on WhatsApp (+91 90153 46869), get Google Maps directions, or open our booking enquiry form.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { data: settings } = await getWebsiteSettings();
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const directionsUrl = settings.google_maps_url || BUSINESS_MAPS_SHARE_URL;

  return (
    <div className="bg-[#080808] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9BB62]">
            SAASTA Selfdrive Desk
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-6xl">
            Contact &amp; Booking
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#B8B8B8]">
            Reach us directly on phone or WhatsApp, view our pickup location on Google Maps, or open our booking enquiry form.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="space-y-4 rounded-2xl border border-[#D9BB62]/30 bg-[#151515] p-7">
            <div className="flex items-start gap-4">
              <Phone className="mt-1 h-5 w-5 text-[#D9BB62]" />
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8B8B8]">
                  Phone &amp; WhatsApp
                </h2>
                <p className="mt-1 text-xl font-semibold text-white">
                  {settings.whatsapp_number}
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WHATSAPP US</span>
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-5">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-[#D9BB62]" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8B8B8]">
                    Business Location
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-white">
                    {settings.address}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#D9BB62]/50 bg-[#080808] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D9BB62] transition hover:bg-[#1C1C20]"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>GET DIRECTIONS</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#151515]">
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

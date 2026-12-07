import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data";
import { ContactForm } from "@/components/contact/ContactForm";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact & Private Showroom Appointments",
  description:
    "Contact our luxury automotive specialists via WhatsApp, telephone, or direct inquiry form.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const { data: settings } = await getWebsiteSettings();
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);

  return (
    <div className="bg-obsidian-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            Concierge Desk
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ivory-50 sm:text-6xl">
            Contact {settings.showroom_name}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ivory-300/80">
            Arrange a private viewing, request a live vehicle walkaround, or inquire about availability and enclosed delivery.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-6">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 text-gold-400" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/65">
                    Telephone
                  </h2>
                  <a
                    href={`tel:${settings.phone_number.replace(/[^\d+]/g, "")}`}
                    className="mt-1 block text-base font-medium text-ivory-50 hover:text-gold-300"
                  >
                    {settings.phone_number}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-6">
              <div className="flex items-start gap-4">
                <MessageCircle className="mt-1 h-5 w-5 text-gold-400" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/65">
                    WhatsApp Concierge
                  </h2>
                  <p className="mt-1 text-base font-medium text-ivory-50">
                    {settings.whatsapp_number}
                  </p>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-400 hover:text-gold-300"
                  >
                    Open WhatsApp Chat →
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-6">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 text-gold-400" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/65">
                    Email
                  </h2>
                  <a
                    href={`mailto:${settings.email}`}
                    className="mt-1 block break-all text-base font-medium text-ivory-50 hover:text-gold-300"
                  >
                    {settings.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-gold-400" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/65">
                    Showroom Location
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ivory-50">
                    {settings.address}
                  </p>
                  {settings.google_maps_url && (
                    <a
                      href={settings.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-gold-400 underline underline-offset-4 hover:text-gold-300"
                    >
                      View on Google Maps
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-6">
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 text-gold-400" />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/65">
                    Opening Hours
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-ivory-50">
                    {settings.opening_hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm
              whatsappNumber={settings.whatsapp_number}
              showroomName={settings.showroom_name}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

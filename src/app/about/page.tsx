import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Our Showroom",
  description:
    "Discover our heritage, vehicle certification standards, and private automotive concierge experience.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { data: settings } = await getWebsiteSettings();
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);

  const standards = [
    "180-point master technician mechanical and diagnostic certification",
    "Paint depth micrometer readings and full provenance verification",
    "Transparent market-calibrated pricing with complete service history",
    "Private showroom appointments and live WhatsApp video walkarounds",
    "Climate-controlled gallery storage and enclosed nationwide delivery",
  ];

  return (
    <div className="bg-obsidian-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            Our Heritage & Philosophy
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ivory-50 sm:text-6xl">
            About {settings.showroom_name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-ivory-200/85">
            {settings.about_content}
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-gold-500/25 lg:col-span-7">
            <Image
              src="/images/showroom-interior.jpg"
              alt={`${settings.showroom_name} showroom interior`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 rounded-2xl border border-white/10 bg-obsidian-850 p-8 lg:col-span-5">
            <div className="flex items-center gap-3 text-gold-300">
              <ShieldCheck className="h-6 w-6" />
              <h2 className="font-display text-2xl font-semibold text-ivory-50">
                The Certification Promise
              </h2>
            </div>
            <ul className="space-y-3.5 text-sm text-ivory-200/85">
              {standards.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Schedule a Private Visit</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-7">
            <Award className="h-7 w-7 text-gold-400" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-ivory-50">
              Hand-Selected Marque Focus
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory-300/80">
              We specialize in Porsche, Mercedes-AMG, BMW M, Bentley, and flagship luxury SUVs with desirable factory options.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-7">
            <Sparkles className="h-7 w-7 text-gold-400" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-ivory-50">
              Concierge Presentation
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory-300/80">
              Every vehicle receives multi-stage paint correction and interior conditioning prior to entering our showroom floor.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-7">
            <ShieldCheck className="h-7 w-7 text-gold-400" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-ivory-50">
              Direct Specialist Access
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ivory-300/80">
              No high-pressure call centers. Speak directly with an experienced vehicle specialist from first WhatsApp message to handover.
            </p>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 rounded-xl border border-gold-500/45 bg-obsidian-950 px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-gold-300 transition hover:bg-obsidian-800"
          >
            Explore Available Inventory →
          </Link>
        </div>
      </div>
    </div>
  );
}

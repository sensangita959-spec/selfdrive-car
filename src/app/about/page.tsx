import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, MessageCircle, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data";
import { buildGeneralWhatsAppUrl, buildTelHref } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SAASTA SELFDRIVE CAR RENTAL SERVICE — quality self-drive rental cars starting from ₹1,500 per day.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { data: settings } = await getWebsiteSettings();
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const telHref = buildTelHref(settings.phone_number || settings.whatsapp_number);

  const benefits = [
    "Affordable Rental Prices — starting from ₹1,500 per day",
    "Quality Maintained Vehicles — inspected & clean fleet",
    "Easy Booking Process — instant Google Form & WhatsApp booking",
    "Customer Support — direct assistance at +91 9239132843",
    "Convenient Self-Drive Experience — travel on your own terms",
  ];

  return (
    <div className="bg-[var(--bg-main)] py-16 transition-colors duration-250 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-accent)]">
            SAASTA Selfdrive Car Rental Service
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[var(--text-primary)] sm:text-6xl">
            ABOUT SAASTA SELFDRIVE
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[var(--text-body)]">
            At SAASTA, we believe every journey should be comfortable, affordable and convenient. We provide quality self-drive rental cars at competitive prices so you can travel on your own terms.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--border-gold)] lg:col-span-7">
            <Image
              src="/images/Nexon/Sunlit White Tata Nexon Front View.png"
              alt="SAASTA Selfdrive Car Rental Fleet"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-8 shadow-card lg:col-span-5">
            <div className="flex items-center gap-3 text-[var(--gold-accent)]">
              <ShieldCheck className="h-6 w-6" />
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Why Choose SAASTA
              </h2>
            </div>
            <ul className="space-y-3.5 text-sm text-[var(--text-body)]">
              {benefits.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold-accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 gap-3 pt-4 sm:grid-cols-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WHATSAPP US</span>
              </a>
              <a
                href={telHref}
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-secondary)] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--gold-accent)]"
              >
                <Phone className="h-4 w-4" />
                <span>CALL NOW</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card">
            <Award className="h-7 w-7 text-[var(--gold-accent)]" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
              Quality Cars at Low Prices
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Self-drive car rentals starting from ₹1,500 per day for city commutes and weekend road trips.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card">
            <Sparkles className="h-7 w-7 text-[var(--gold-accent)]" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
              Easy Booking Process
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Submit your rental enquiry in seconds via our booking form or connect on WhatsApp.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card">
            <ShieldCheck className="h-7 w-7 text-[var(--gold-accent)]" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-[var(--text-primary)]">
              Direct Customer Support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              Speak directly with our team at {settings.whatsapp_number} for availability and pickup coordination.
            </p>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-card)] px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--gold-accent)] transition hover:bg-[var(--bg-card-hover)]"
          >
            Explore Available Cars →
          </Link>
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, CheckCircle2, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { getWebsiteSettings } from "@/lib/data";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SAASTA SELFDRIVE CAR RENTAL SERVICE — quality self-drive rental cars starting from ₹1,500 per day.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const { data: settings } = await getWebsiteSettings();
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);

  const benefits = [
    "Affordable Rental Prices — starting from ₹1,500 per day",
    "Quality Maintained Vehicles — inspected & clean fleet",
    "Easy Booking Process — instant Google Form & WhatsApp booking",
    "Customer Support — direct assistance at +91 90153 46869",
    "Convenient Self-Drive Experience — travel on your own terms",
  ];

  return (
    <div className="bg-[#080808] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9BB62]">
            SAASTA Selfdrive Car Rental Service
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-white sm:text-6xl">
            ABOUT SAASTA SELFDRIVE
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#D6D6D6]">
            At SAASTA, we believe every journey should be comfortable, affordable and convenient. We provide quality self-drive rental cars at competitive prices so you can travel on your own terms.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#D9BB62]/30 lg:col-span-7">
            <Image
              src="/images/Nexon/Sunlit White Tata Nexon Front View.png"
              alt="SAASTA Selfdrive Car Rental Fleet"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 rounded-2xl border border-white/10 bg-[#151515] p-8 lg:col-span-5">
            <div className="flex items-center gap-3 text-[#D9BB62]">
              <ShieldCheck className="h-6 w-6" />
              <h2 className="font-display text-2xl font-semibold text-white">
                Why Choose SAASTA
              </h2>
            </div>
            <ul className="space-y-3.5 text-sm text-[#D6D6D6]">
              {benefits.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BB62]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp: {settings.whatsapp_number}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-7">
            <Award className="h-7 w-7 text-[#D9BB62]" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-white">
              Quality Cars at Low Prices
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
              Self-drive car rentals starting from ₹1,500 per day for city commutes and weekend road trips.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-7">
            <Sparkles className="h-7 w-7 text-[#D9BB62]" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-white">
              Easy Booking Process
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
              Submit your rental enquiry in seconds via our booking form or connect on WhatsApp.
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-[#151515] p-7">
            <ShieldCheck className="h-7 w-7 text-[#D9BB62]" />
            <h3 className="mt-4 font-display text-2xl font-semibold text-white">
              Direct Customer Support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
              Speak directly with our team at {settings.whatsapp_number} for availability and pickup coordination.
            </p>
          </div>
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/cars"
            className="inline-flex items-center gap-2 rounded-xl border border-[#D9BB62]/45 bg-[#151515] px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#D9BB62] transition hover:bg-[#1C1C20]"
          >
            Explore Available Cars →
          </Link>
        </div>
      </div>
    </div>
  );
}

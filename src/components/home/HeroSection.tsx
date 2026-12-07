"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown, MessageCircle, ShieldCheck } from "lucide-react";
import type { WebsiteSettings } from "@/types/database";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface HeroSectionProps {
  settings: WebsiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const whatsappHref = buildGeneralWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.showroom_name}! I would like to explore your current luxury vehicle collection.`
  );

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-obsidian-950">
      {/* Background Image */}
      <motion.div
        initial={{ scale: 1.07, opacity: 0.7 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/hero-car.jpg"
          alt="Luxury flagship vehicle inside private showroom"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian-950 via-obsidian-950/80 to-obsidian-950/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-transparent to-obsidian-950/50" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold-500/35 bg-obsidian-950/75 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-gold-300 backdrop-blur-md">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
            <span>Certified Collector & Luxury Dealership</span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-ivory-50 sm:text-6xl lg:text-7xl">
            {settings.homepage_headline}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory-200/85 sm:text-lg">
            {settings.homepage_description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/cars"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gold-gradient px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-obsidian-950 shadow-gold transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Explore Cars</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-gold-500/45 bg-obsidian-950/70 px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ivory-50 backdrop-blur-md transition-all hover:border-gold-400 hover:bg-obsidian-900"
            >
              <MessageCircle className="h-4 w-4 text-gold-400" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>

          {/* Showroom Trust Metrics */}
          <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-8">
            <div>
              <div className="font-display text-2xl font-semibold text-gold-300 sm:text-3xl">
                180+
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.14em] text-ivory-300/70">
                Point Inspection
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-gold-300 sm:text-3xl">
                100%
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.14em] text-ivory-300/70">
                Verified Provenance
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-gold-300 sm:text-3xl">
                24/7
              </div>
              <div className="mt-1 text-xs uppercase tracking-[0.14em] text-ivory-300/70">
                Concierge Line
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#featured"
        aria-label="Scroll to Featured Vehicles"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/15 bg-obsidian-950/70 p-2.5 text-gold-300 backdrop-blur-md transition hover:border-gold-500/50"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { WebsiteSettings } from "@/types/database";
import { buildGeneralWhatsAppUrl, buildTelHref } from "@/lib/whatsapp";
import { triggerBookingFormModal } from "@/components/contact/GoogleEnquiryForm";

interface HeroSectionProps {
  settings: WebsiteSettings;
}

export function HeroSection({ settings }: HeroSectionProps) {
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const telHref = buildTelHref(settings.phone_number || settings.whatsapp_number);

  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#080808]">
      {/* Real Car Background Photograph */}
      <motion.div
        initial={{ scale: 1.05, opacity: 0.75 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.1, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/Nexon/Sunlit White Tata Nexon Front View.png"
          alt="SAASTA Selfdrive Car Rental Fleet"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/88 to-[#080808]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/55" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Premium Service Badge */}
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D9BB62]/45 bg-[#080808]/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D9BB62] backdrop-blur-md">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>RELIABLE SELF-DRIVE CAR RENTAL SERVICE</span>
          </div>

          <h1 className="font-display text-4xl font-semibold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Find Your Perfect Ride. Drive Your Freedom.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D6D6D6] sm:text-lg">
            Experience comfortable, affordable and reliable self-drive car rentals. Choose your favourite vehicle and enjoy every journey with complete freedom.
          </p>

          {/* Prominent Gold Pricing & Quality Tagline Strip */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#D9BB62]/60 bg-gradient-to-r from-[#D9BB62]/20 via-[#D9BB62]/10 to-transparent px-5 py-3 backdrop-blur-md">
              <Sparkles className="h-4 w-4 text-[#D9BB62]" />
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#EFE09B] sm:text-sm">
                STARTING FROM ₹1,500 / DAY
              </span>
            </div>

            <div className="inline-flex flex-wrap items-center gap-2 rounded-xl border border-[#D9BB62]/35 bg-[#151515]/90 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="text-[#D9BB62]">QUALITY CARS AT LOW PRICES</span>
              <span className="text-white/30">•</span>
              <span className="text-[#EFE09B]">NO BREAKDOWN ASSURANCE</span>
              <span className="text-[10px] font-normal normal-case tracking-normal text-[#B8B8B8]">
                (Regularly inspected &amp; maintained fleet)
              </span>
            </div>
          </div>

          {/* Hero Action Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            {/* PRIMARY: BOOK YOUR CAR */}
            <button
              type="button"
              onClick={triggerBookingFormModal}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gold-gradient px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#080808] shadow-gold transition-all duration-250 hover:scale-[1.02] hover:brightness-105 hover:shadow-[0_12px_36px_-6px_rgba(217,187,98,0.5)] active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-[#EFE09B]"
            >
              <CalendarCheck className="h-4 w-4" />
              <span>BOOK YOUR CAR</span>
            </button>

            {/* SECONDARY: EXPLORE AVAILABLE CARS (smooth scroll to Available Cars section) */}
            <a
              href="#featured"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D9BB62]/70 bg-[#080808]/75 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-md transition-all duration-250 hover:scale-[1.02] hover:border-[#D9BB62] hover:bg-[#151515] hover:text-[#EFE09B] hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-[#D9BB62]/60"
            >
              <span>EXPLORE AVAILABLE CARS</span>
              <ArrowRight className="h-4 w-4 text-[#D9BB62] transition-transform duration-250 group-hover:translate-x-1" />
            </a>

            {/* ADDITIONAL: WHATSAPP US */}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D9BB62]/60 bg-[#080808]/75 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#D9BB62] backdrop-blur-md transition-all duration-250 hover:scale-[1.02] hover:border-[#D9BB62] hover:bg-[#151515] hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-[#D9BB62]/60"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WHATSAPP US</span>
            </a>

            {/* ADDITIONAL: CALL NOW */}
            <a
              href={telHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-[#D9BB62]/60 bg-[#080808]/75 px-6 py-4 text-sm font-semibold uppercase tracking-[0.15em] text-[#D9BB62] backdrop-blur-md transition-all duration-250 hover:scale-[1.02] hover:border-[#D9BB62] hover:bg-[#151515] hover:shadow-gold focus:outline-none focus:ring-2 focus:ring-[#D9BB62]/60"
            >
              <Phone className="h-4 w-4" />
              <span>CALL NOW</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#enquiry-section"
        aria-label="Scroll to Booking Enquiry"
        className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/15 bg-[#080808]/75 p-2.5 text-[#D9BB62] backdrop-blur-md transition hover:border-[#D9BB62]/60"
      >
        <ChevronDown className="h-5 w-5 animate-bounce" />
      </a>
    </section>
  );
}

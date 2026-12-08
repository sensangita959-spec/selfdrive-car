"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  CarFront,
  CheckCircle2,
  Headphones,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Sparkles,
} from "lucide-react";
import type { Car, WebsiteSettings } from "@/types/database";
import { CarCard } from "@/components/cars/CarCard";
import {
  GoogleEnquiryForm,
  triggerBookingFormModal,
} from "@/components/contact/GoogleEnquiryForm";
import { BUSINESS_MAPS_SHARE_URL } from "@/lib/demo-data";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface HomeSectionsProps {
  cars: Car[];
  settings: WebsiteSettings;
}

const ABOUT_BENEFITS = [
  {
    icon: Award,
    title: "Affordable Rental Prices",
    description:
      "Transparent daily rental rates starting from ₹1,500 per day with flexible trip options.",
  },
  {
    icon: BadgeCheck,
    title: "Quality Maintained Vehicles",
    description:
      "Every car is regularly serviced and inspected for a smooth, dependable drive.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking Process",
    description:
      "Quick rental enquiry via our booking form or instant confirmation on WhatsApp.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Direct assistance from our team at +91 90153 46869 before and during your trip.",
  },
  {
    icon: CarFront,
    title: "Convenient Self-Drive Experience",
    description:
      "Pick your favourite car and enjoy complete freedom on city and outstation journeys.",
  },
];

export function HomeSections({ cars, settings }: HomeSectionsProps) {
  const featuredCars = cars.filter((c) => c.is_featured).slice(0, 6);
  const displayCars = featuredCars.length > 0 ? featuredCars : cars.slice(0, 5);
  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);
  const directionsUrl = settings.google_maps_url || BUSINESS_MAPS_SHARE_URL;

  return (
    <>
      {/* Compact Booking Enquiry Section */}
      <section
        id="enquiry-section"
        className="border-t border-[#D9BB62]/20 bg-[#080808] bg-obsidian-radial py-20"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <GoogleEnquiryForm />
        </div>
      </section>

      {/* Available Self-Drive Cars Section */}
      <section id="featured" className="border-t border-white/[0.08] bg-[#0D0D0F] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#D9BB62]/45 bg-[#D9BB62]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EFE09B]">
                <Sparkles className="h-3.5 w-3.5 text-[#D9BB62]" />
                <span>CAR RENTALS STARTING FROM ₹1,500 PER DAY</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold text-white sm:text-5xl">
                Available Self-Drive Cars
              </h2>
            </div>
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 rounded-xl border border-[#D9BB62]/45 bg-[#151515] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BB62] transition hover:border-[#D9BB62] hover:bg-[#1C1C20]"
            >
              <span>View Full Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayCars.map((car, index) => (
              <CarCard
                key={car.id}
                car={car}
                whatsappNumber={settings.whatsapp_number}
                index={index}
              />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/cars"
              className="inline-flex items-center gap-2.5 rounded-xl bg-gold-gradient px-8 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#080808] shadow-gold transition hover:-translate-y-0.5"
            >
              <span>View Full Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="border-t border-white/[0.08] bg-[#080808] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#D9BB62]/30 lg:col-span-6"
            >
              <Image
                src="/images/Hundai I-20/WhatsApp Image 2026-12-08 at 7.43.42 PM.jpeg"
                alt="SAASTA Selfdrive maintained rental car"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/65 via-transparent to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9BB62]">
                Drive On Your Own Terms
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-white sm:text-5xl">
                ABOUT SAASTA SELFDRIVE
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#D6D6D6]">
                At SAASTA, we believe every journey should be comfortable, affordable and convenient. We provide quality self-drive rental cars at competitive prices so you can travel on your own terms.
              </p>

              <ul className="mt-7 space-y-3 text-sm text-[#D6D6D6]">
                {ABOUT_BENEFITS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BB62]" />
                    <span>
                      <strong className="font-semibold text-white">
                        {item.title}:
                      </strong>{" "}
                      <span className="text-[#B8B8B8]">{item.description}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-white transition hover:border-[#D9BB62]/60"
                >
                  <span>About Us</span>
                  <ArrowRight className="h-4 w-4 text-[#D9BB62]" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold text-[#080808] shadow-gold"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="border-t border-white/[0.08] bg-[#151515] py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#D9BB62]/35 bg-[#080808] p-8 shadow-card sm:p-12">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="space-y-5 lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#D9BB62]">
                  Contact SAASTA Selfdrive
                </p>
                <h2 className="font-display text-3xl font-semibold text-white sm:text-5xl">
                  Ready to Hit the Road?
                </h2>
                <p className="text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
                  Reach out directly on WhatsApp, call us for rental availability, or open our quick booking enquiry form.
                </p>

                <div className="grid gap-4 pt-2 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/10 bg-[#151515] p-4">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#D9BB62]">
                      <Phone className="h-3.5 w-3.5" />
                      <span>Phone &amp; WhatsApp</span>
                    </div>
                    <a
                      href={`tel:${settings.whatsapp_number.replace(/[^\d+]/g, "")}`}
                      className="mt-2 block text-base font-semibold text-white hover:text-[#D9BB62]"
                    >
                      {settings.whatsapp_number}
                    </a>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#151515] p-4">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#D9BB62]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Business Location</span>
                    </div>
                    <p className="mt-2 text-sm text-[#D6D6D6]">
                      {settings.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3.5 lg:col-span-5">
                <button
                  type="button"
                  onClick={triggerBookingFormModal}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#080808] shadow-gold transition hover:opacity-95"
                >
                  <CalendarCheck className="h-4 w-4" />
                  <span>OPEN BOOKING FORM</span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D9BB62]/50 bg-[#151515] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#D9BB62] transition hover:bg-[#1C1C20]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WHATSAPP US</span>
                </a>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#D9BB62]/60"
                >
                  <Navigation className="h-4 w-4 text-[#D9BB62]" />
                  <span>GET DIRECTIONS</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

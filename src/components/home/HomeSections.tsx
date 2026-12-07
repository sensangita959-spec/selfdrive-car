"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CalendarCheck,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  Star,
} from "lucide-react";
import type { Car, WebsiteSettings } from "@/types/database";
import { CarCard } from "@/components/cars/CarCard";
import { ContactForm } from "@/components/contact/ContactForm";
import { TESTIMONIALS } from "@/lib/demo-data";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface HomeSectionsProps {
  cars: Car[];
  settings: WebsiteSettings;
}

const PILLARS = [
  {
    icon: BadgeCheck,
    title: "Trusted Vehicles",
    description:
      "Every automobile is hand-selected with verified service history, clean provenance, and a rigorous 180-point master technician inspection.",
  },
  {
    icon: Award,
    title: "Transparent Pricing",
    description:
      "Market-calibrated valuations with zero hidden documentation surprises. Clear specification sheets and full condition disclosures.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking",
    description:
      "Connect directly with our showroom specialists on WhatsApp to arrange a private gallery viewing, live video walkaround, or reservation.",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    description:
      "Dedicated post-purchase concierge guidance covering enclosed delivery, registration coordination, and ongoing maintenance.",
  },
];

export function HomeSections({ cars, settings }: HomeSectionsProps) {
  const featuredCars = cars.filter((c) => c.is_featured).slice(0, 3);
  const availableInventory = cars
    .filter((c) => c.status === "AVAILABLE")
    .slice(0, 6);

  const whatsappHref = buildGeneralWhatsAppUrl(settings.whatsapp_number);

  return (
    <>
      {/* B. Featured Cars */}
      <section id="featured" className="border-t border-white/[0.06] bg-obsidian-900 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
                Curated Highlights
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
                Featured Vehicles
              </h2>
            </div>
            <Link
              href="/cars"
              className="inline-flex items-center gap-2 text-sm font-medium text-gold-300 transition hover:text-gold-200"
            >
              <span>View Full Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredCars.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredCars.map((car, index) => (
                <CarCard
                  key={car.id}
                  car={car}
                  whatsappNumber={settings.whatsapp_number}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-white/10 bg-obsidian-850 p-10 text-center text-sm text-ivory-300/75">
              Featured vehicles will appear here once marked as featured in the showroom dashboard.
            </div>
          )}
        </div>
      </section>

      {/* C. Available Inventory */}
      <section className="border-t border-white/[0.06] bg-obsidian-950 bg-obsidian-radial py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
                Ready For Immediate Handover
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
                Available Inventory
              </h2>
            </div>
            <Link
              href="/cars?status=AVAILABLE"
              className="inline-flex items-center gap-2 rounded-xl border border-gold-500/40 bg-obsidian-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300 transition hover:border-gold-400 hover:bg-obsidian-800"
            >
              <span>Browse All Available</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {availableInventory.length > 0 ? (
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {availableInventory.map((car, index) => (
                <CarCard
                  key={car.id}
                  car={car}
                  whatsappNumber={settings.whatsapp_number}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-white/10 bg-obsidian-850 p-12 text-center">
              <p className="text-base text-ivory-200">
                All current vehicles are reserved or sold. Contact our concierge to source your preferred specification.
              </p>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold text-obsidian-950"
              >
                <MessageCircle className="h-4 w-4" />
                Request Bespoke Sourcing
              </a>
            </div>
          )}
        </div>
      </section>

      {/* D. Why Choose Us */}
      <section className="border-t border-white/[0.06] bg-obsidian-900 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
              The Aurelia Standard
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
              Why Discerning Collectors Choose Us
            </h2>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-obsidian-850/80 p-7 transition-colors hover:border-gold-500/40"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gold-500/35 bg-gold-500/10 text-gold-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ivory-50">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-300/75">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. About Our Showroom */}
      <section id="about" className="border-t border-white/[0.06] bg-obsidian-950 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-gold-500/25 lg:col-span-6"
          >
            <Image
              src="/images/showroom-interior.jpg"
              alt={`${settings.showroom_name} private automotive gallery`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/70 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
              About Our Showroom
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
              Crafted Around Automotive Heritage
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ivory-200/80">
              {settings.about_content}
            </p>

            <div className="mt-8 grid gap-4 border-y border-white/10 py-6 sm:grid-cols-2">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-gold-400">
                  Showroom Gallery
                </div>
                <div className="mt-1.5 text-sm text-ivory-100">{settings.address}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-gold-400">
                  Opening Hours
                </div>
                <div className="mt-1.5 text-sm text-ivory-100">{settings.opening_hours}</div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-ivory-50 transition hover:border-gold-500/50"
              >
                <span>Our Heritage & Process</span>
                <ArrowRight className="h-4 w-4 text-gold-400" />
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold text-obsidian-950 shadow-gold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Book Private Viewing</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* F. Customer Testimonials */}
      <section className="border-t border-white/[0.06] bg-obsidian-900 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
              Client Voices
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
              Trusted by Collectors & Enthusiasts
            </h2>
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {TESTIMONIALS.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-obsidian-850 p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-gold-400">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-gold-400" />
                      ))}
                    </div>
                    <Quote className="h-6 w-6 text-gold-500/30" />
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ivory-200/85">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <div className="font-display text-lg font-semibold text-ivory-50">
                    {item.name}
                  </div>
                  <div className="text-xs uppercase tracking-[0.14em] text-gold-400/85">
                    {item.role}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* G. Contact Section */}
      <section id="contact" className="border-t border-white/[0.06] bg-obsidian-950 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
                Speak With Our Team
              </p>
              <h2 className="font-display text-3xl font-semibold text-ivory-50 sm:text-5xl">
                Private Appointments & Inquiries
              </h2>
              <p className="text-sm leading-relaxed text-ivory-300/80">
                Have a question about provenance, bespoke financing, enclosed shipping, or scheduling a showroom visit? Reach our concierge instantly via WhatsApp or send us a direct inquiry.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-obsidian-900 p-4">
                  <Phone className="mt-0.5 h-5 w-5 text-gold-400" />
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-ivory-300/65">
                      Direct Telephone
                    </div>
                    <a
                      href={`tel:${settings.phone_number.replace(/[^\d+]/g, "")}`}
                      className="mt-1 block text-sm font-medium text-ivory-50 hover:text-gold-300"
                    >
                      {settings.phone_number}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-obsidian-900 p-4">
                  <Mail className="mt-0.5 h-5 w-5 text-gold-400" />
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-ivory-300/65">
                      Concierge Email
                    </div>
                    <a
                      href={`mailto:${settings.email}`}
                      className="mt-1 block text-sm font-medium text-ivory-50 hover:text-gold-300"
                    >
                      {settings.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-xl border border-white/10 bg-obsidian-900 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 text-gold-400" />
                  <div>
                    <div className="text-xs uppercase tracking-[0.16em] text-ivory-300/65">
                      Showroom Address
                    </div>
                    <p className="mt-1 text-sm text-ivory-50">{settings.address}</p>
                    {settings.google_maps_url && (
                      <a
                        href={settings.google_maps_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-block text-xs font-medium text-gold-400 underline underline-offset-4 hover:text-gold-300"
                      >
                        Get Directions
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-obsidian-950 shadow-gold transition hover:opacity-95"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp Now</span>
              </a>
            </div>

            <div className="lg:col-span-7">
              <ContactForm
                whatsappNumber={settings.whatsapp_number}
                showroomName={settings.showroom_name}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

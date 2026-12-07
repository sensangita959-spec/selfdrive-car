import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CarFront,
  Fuel,
  Gauge,
  MessageCircle,
  Phone,
  Settings2,
  ShieldCheck,
  Users,
} from "lucide-react";
import { getPublicCarBySlugOrId, getPublicCars, getWebsiteSettings } from "@/lib/data";
import { AvailabilityBadge } from "@/components/cars/AvailabilityBadge";
import { CarGallery } from "@/components/cars/CarGallery";
import { CarCard } from "@/components/cars/CarCard";
import { buildCarWhatsAppUrl, formatCurrency, formatMileage } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

interface CarDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CarDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data: car } = await getPublicCarBySlugOrId(slug);
  if (!car) {
    return { title: "Vehicle Not Found" };
  }

  const cover = car.car_images?.[0]?.image_url || "/images/car-porsche-1.jpg";
  return {
    title: `${car.year} ${car.name} — ${car.model}`,
    description: car.description,
    openGraph: {
      title: `${car.year} ${car.name} | ${formatCurrency(car.price, car.currency)}`,
      description: car.description,
      images: [{ url: cover, alt: car.name }],
    },
  };
}

export default async function CarDetailPage({ params }: CarDetailPageProps) {
  const { slug } = await params;
  const [{ data: car }, { data: settings }, { data: allCars }] = await Promise.all([
    getPublicCarBySlugOrId(slug),
    getWebsiteSettings(),
    getPublicCars(),
  ]);

  if (!car) {
    notFound();
  }

  const isAvailable = car.status === "AVAILABLE";
  const whatsappUrl = buildCarWhatsAppUrl(settings.whatsapp_number, car);

  const relatedCars = allCars
    .filter((c) => c.id !== car.id && c.status === "AVAILABLE")
    .slice(0, 3);

  const specs = [
    { label: "Brand", value: car.brand, icon: CarFront },
    { label: "Model", value: car.model, icon: ShieldCheck },
    { label: "Year", value: String(car.year), icon: Calendar },
    { label: "Fuel Type", value: car.fuel_type, icon: Fuel },
    { label: "Transmission", value: car.transmission, icon: Settings2 },
    {
      label: "Mileage",
      value: formatMileage(car.mileage, car.mileage_unit),
      icon: Gauge,
    },
    { label: "Engine", value: car.engine_capacity || "Certified Spec", icon: Settings2 },
    {
      label: "Seating",
      value: `${car.seating_capacity} Passengers`,
      icon: Users,
    },
  ];

  return (
    <div className="bg-obsidian-900 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-ivory-300/80 transition hover:text-gold-300"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Showroom Inventory</span>
        </Link>

        {/* Top Overview Layout */}
        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-7">
            <CarGallery images={car.car_images ?? []} carName={car.name} />
          </div>

          {/* Primary Purchase / Inquiry Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-white/10 bg-obsidian-850/95 p-7 shadow-card sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                  {car.brand} • {car.year}
                </span>
                <AvailabilityBadge status={car.status} size="md" />
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold text-ivory-50 sm:text-4xl">
                {car.name}
              </h1>
              <p className="mt-1 text-base text-ivory-300/80">{car.model}</p>

              <div className="mt-6 border-y border-white/10 py-5">
                <div className="text-xs uppercase tracking-[0.18em] text-ivory-300/60">
                  Showroom Valuation
                </div>
                <div className="mt-1 text-3xl font-semibold text-gold-300 sm:text-4xl">
                  {formatCurrency(car.price, car.currency)}
                </div>
              </div>

              {/* Key Quick Specs */}
              <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-3.5">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-ivory-300/60">
                    Mileage
                  </div>
                  <div className="mt-1 font-medium text-ivory-50">
                    {formatMileage(car.mileage, car.mileage_unit)}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-3.5">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-ivory-300/60">
                    Powertrain
                  </div>
                  <div className="mt-1 font-medium text-ivory-50">{car.fuel_type}</div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-3.5">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-ivory-300/60">
                    Transmission
                  </div>
                  <div className="mt-1 truncate font-medium text-ivory-50" title={car.transmission}>
                    {car.transmission}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.07] bg-obsidian-950/70 p-3.5">
                  <div className="text-[11px] uppercase tracking-[0.14em] text-ivory-300/60">
                    Seating
                  </div>
                  <div className="mt-1 font-medium text-ivory-50">
                    {car.seating_capacity} Seats
                  </div>
                </div>
              </div>

              {/* WhatsApp Booking CTA */}
              <div className="mt-7 space-y-3">
                {isAvailable ? (
                  <>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gold-gradient px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-obsidian-950 shadow-gold transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>Book / Inquire on WhatsApp</span>
                    </a>
                    <a
                      href={`tel:${settings.phone_number.replace(/[^\d+]/g, "")}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-ivory-100 transition hover:border-gold-500/50"
                    >
                      <Phone className="h-4 w-4 text-gold-400" />
                      <span>Call Concierge: {settings.phone_number}</span>
                    </a>
                    <p className="text-center text-xs leading-relaxed text-ivory-300/65">
                      Submitting an inquiry connects you directly with our showroom team. Final booking confirmation is completed through direct showroom communication.
                    </p>
                  </>
                ) : (
                  <div className="space-y-3">
                    <button
                      type="button"
                      disabled
                      className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-ivory-300/45"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>
                        {car.status === "SOLD"
                          ? "Vehicle Sold — Booking Closed"
                          : "Currently Unavailable for Booking"}
                      </span>
                    </button>
                    <p className="text-center text-xs leading-relaxed text-ivory-300/70">
                      {car.status === "SOLD"
                        ? "This automobile has already found its new collector. Explore similar models below or contact us to source a comparable specification."
                        : "This automobile is currently undergoing inspection or reserved. View full specifications below or check back shortly."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Full Description & Technical Specifications */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-2xl border border-white/10 bg-obsidian-850 p-7 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-ivory-50 sm:text-3xl">
                Showroom Overview
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ivory-200/85">
                {car.description}
              </p>
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="rounded-2xl border border-white/10 bg-obsidian-850 p-7">
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  Exterior Details
                </h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ivory-200/80">
                  {car.exterior_details || "Factory luxury exterior finish and showroom detailing."}
                </p>
              </section>

              <section className="rounded-2xl border border-white/10 bg-obsidian-850 p-7">
                <h3 className="font-display text-xl font-semibold text-gold-300">
                  Interior Details
                </h3>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ivory-200/80">
                  {car.interior_details || "Handcrafted luxury leather cabin appointments."}
                </p>
              </section>
            </div>
          </div>

          <div className="lg:col-span-5">
            <section className="rounded-2xl border border-white/10 bg-obsidian-850 p-7 sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-ivory-50">
                Technical Specifications
              </h2>
              <dl className="mt-6 divide-y divide-white/10">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <dt className="flex items-center gap-2.5 text-ivory-300/75">
                        <Icon className="h-4 w-4 text-gold-500" />
                        <span>{spec.label}</span>
                      </dt>
                      <dd className="text-right font-medium text-ivory-50">{spec.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          </div>
        </div>

        {/* Related Available Vehicles */}
        {relatedCars.length > 0 && (
          <section className="mt-20 border-t border-white/10 pt-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-400">
                  Continue Exploring
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-ivory-50">
                  More Available Automobiles
                </h2>
              </div>
              <Link
                href="/cars"
                className="text-sm font-medium text-gold-300 hover:text-gold-200"
              >
                View All →
              </Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedCars.map((item, idx) => (
                <CarCard
                  key={item.id}
                  car={item}
                  whatsappNumber={settings.whatsapp_number}
                  index={idx}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

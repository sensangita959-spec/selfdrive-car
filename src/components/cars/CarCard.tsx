"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Fuel, Gauge, MessageCircle, Settings2, Images } from "lucide-react";
import type { Car } from "@/types/database";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { buildCarWhatsAppUrl, formatCurrency, formatMileage } from "@/lib/whatsapp";

interface CarCardProps {
  car: Car;
  whatsappNumber: string;
  index?: number;
}

export function CarCard({ car, whatsappNumber, index = 0 }: CarCardProps) {
  const coverImage =
    car.car_images?.find((img) => img.is_cover)?.image_url ||
    car.car_images?.[0]?.image_url ||
    "/images/car-porsche-1.jpg";
  const imageCount = car.car_images?.length ?? 0;
  const isAvailable = car.status === "AVAILABLE";
  const whatsappHref = buildCarWhatsAppUrl(whatsappNumber, car);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-obsidian-850/90 shadow-card transition-all duration-300 hover:border-gold-500/45 hover:bg-obsidian-800"
    >
      {/* Image */}
      <Link
        href={`/cars/${car.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-obsidian-950"
      >
        <Image
          src={coverImage}
          alt={`${car.year} ${car.name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/15 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <AvailabilityBadge status={car.status} />
          {car.is_featured && (
            <span className="rounded-full border border-gold-400/50 bg-obsidian-950/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-300 backdrop-blur-md">
              Featured
            </span>
          )}
        </div>

        {imageCount > 1 && (
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950/75 px-2.5 py-1 text-[11px] font-medium text-ivory-200 backdrop-blur-md">
            <Images className="h-3.5 w-3.5 text-gold-400" />
            {imageCount} Photos
          </div>
        )}
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-1 flex items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-gold-400/90">
          <span>{car.brand}</span>
          <span className="text-ivory-300/75">{car.year}</span>
        </div>

        <Link href={`/cars/${car.slug}`} className="group/title">
          <h3 className="font-display text-2xl font-semibold tracking-wide text-ivory-50 transition-colors group-hover/title:text-gold-300">
            {car.name}
          </h3>
          <p className="mt-0.5 text-sm text-ivory-300/70">{car.model}</p>
        </Link>

        <div className="mt-4 text-2xl font-semibold tracking-tight text-gold-300">
          {formatCurrency(car.price, car.currency)}
        </div>

        {/* Specs Grid */}
        <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-3.5 text-xs text-ivory-200/80">
          <div className="flex items-center gap-1.5 truncate" title={car.fuel_type}>
            <Fuel className="h-3.5 w-3.5 shrink-0 text-gold-500" />
            <span className="truncate">{car.fuel_type}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate" title={car.transmission}>
            <Settings2 className="h-3.5 w-3.5 shrink-0 text-gold-500" />
            <span className="truncate">{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5 truncate">
            <Gauge className="h-3.5 w-3.5 shrink-0 text-gold-500" />
            <span className="truncate">{formatMileage(car.mileage, car.mileage_unit)}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-3 pt-1">
          <Link
            href={`/cars/${car.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-ivory-50 transition-all hover:border-gold-500/60 hover:bg-white/[0.09]"
          >
            View Details
            <ArrowUpRight className="h-4 w-4 text-gold-400" />
          </Link>

          {isAvailable ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Inquire about ${car.name} on WhatsApp`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-obsidian-950 shadow-gold transition-transform duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              title={
                car.status === "SOLD"
                  ? "This vehicle has been sold"
                  : "This vehicle is currently unavailable for booking"
              }
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-medium text-ivory-300/40"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{car.status === "SOLD" ? "Sold" : "Unavailable"}</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

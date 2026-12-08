"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Fuel,
  Images,
  MessageCircle,
  Settings2,
  Users,
} from "lucide-react";
import type { Car } from "@/types/database";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { buildCarWhatsAppUrl, formatCurrency } from "@/lib/whatsapp";

interface CarCardProps {
  car: Car;
  whatsappNumber: string;
  index?: number;
}

const FALLBACK_IMAGE = "/images/Nexon/Sunlit White Tata Nexon Front View.png";

export function CarCard({ car, whatsappNumber, index = 0 }: CarCardProps) {
  const initialCover =
    car.car_images?.find((img) => img.is_cover)?.image_url ||
    car.car_images?.[0]?.image_url ||
    FALLBACK_IMAGE;

  const [imgSrc, setImgSrc] = useState(initialCover);
  const imageCount = car.car_images?.length ?? 0;
  const isAvailable = car.status === "AVAILABLE";
  const whatsappHref = buildCarWhatsAppUrl(whatsappNumber, car);

  const hasRentalSpecs =
    Boolean(car.fuel_type) ||
    Boolean(car.transmission) ||
    car.seating_capacity != null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.25) }}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#151515] shadow-card transition-all duration-300 hover:border-[#D9BB62]/55 hover:bg-[#19191D]"
    >
      {/* Vehicle Image */}
      <Link
        href={`/cars/${car.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#080808]"
      >
        <Image
          src={imgSrc}
          alt={car.year ? `${car.year} ${car.name}` : `${car.name} ${car.model}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          onError={() => {
            if (imgSrc !== FALLBACK_IMAGE) setImgSrc(FALLBACK_IMAGE);
          }}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/15 to-transparent" />

        <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
          <AvailabilityBadge status={car.status} />
          {car.is_featured && (
            <span className="rounded-full border border-[#D9BB62]/50 bg-[#080808]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#EFE09B] backdrop-blur-md">
              Popular Ride
            </span>
          )}
        </div>

        {imageCount > 0 && (
          <div className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#080808]/75 px-2.5 py-1 text-[11px] font-medium text-[#D6D6D6] backdrop-blur-md">
            <Images className="h-3.5 w-3.5 text-[#D9BB62]" />
            {imageCount} {imageCount === 1 ? "Photo" : "Photos"}
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-1 flex items-center justify-between gap-2 text-xs uppercase tracking-[0.18em] text-[#D9BB62]">
          <span>{car.brand}</span>
          {car.year ? (
            <span className="text-[#B8B8B8]">{car.year}</span>
          ) : null}
        </div>

        <Link href={`/cars/${car.slug}`} className="group/title">
          <h3 className="font-display text-2xl font-semibold tracking-wide text-white transition-colors group-hover/title:text-[#D9BB62]">
            {car.name}
          </h3>
          <p className="mt-0.5 text-sm font-medium text-[#B8B8B8]">
            {car.model}
          </p>
        </Link>

        {car.price != null ? (
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-2xl font-semibold tracking-tight text-[#D9BB62]">
              {formatCurrency(car.price, car.currency)}
            </span>
            <span className="text-xs uppercase tracking-wider text-[#B8B8B8]">
              / day
            </span>
          </div>
        ) : (
          <div className="mt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#D9BB62]">
            Starting from ₹1,500 / day • Enquire for Quote
          </div>
        )}

        {/* Rental Specs Row (shown when verified specs exist) */}
        {hasRentalSpecs && (
          <div className="mt-5 grid grid-cols-3 gap-2 border-y border-white/10 py-3.5 text-xs text-[#D6D6D6]">
            {car.fuel_type && (
              <div className="flex items-center gap-1.5 truncate" title={car.fuel_type}>
                <Fuel className="h-3.5 w-3.5 shrink-0 text-[#D9BB62]" />
                <span className="truncate">{car.fuel_type}</span>
              </div>
            )}
            {car.transmission && (
              <div className="flex items-center gap-1.5 truncate" title={car.transmission}>
                <Settings2 className="h-3.5 w-3.5 shrink-0 text-[#D9BB62]" />
                <span className="truncate">{car.transmission}</span>
              </div>
            )}
            {car.seating_capacity != null && (
              <div className="flex items-center gap-1.5 truncate">
                <Users className="h-3.5 w-3.5 shrink-0 text-[#D9BB62]" />
                <span className="truncate">{car.seating_capacity} Seats</span>
              </div>
            )}
          </div>
        )}

        {/* Actions: BOOK NOW + WHATSAPP ENQUIRY */}
        <div className="mt-auto flex items-center gap-3 pt-5">
          <Link
            href={`/cars/${car.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-all hover:border-[#D9BB62]/60 hover:bg-white/[0.09]"
          >
            <span>Book Now</span>
            <ArrowUpRight className="h-4 w-4 text-[#D9BB62]" />
          </Link>

          {isAvailable ? (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp Enquiry for ${car.name}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#080808] shadow-gold transition-transform duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="This car is currently unavailable for booking"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-[#B8B8B8]/50"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Unavailable</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

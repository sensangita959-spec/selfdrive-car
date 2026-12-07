import type { Car } from "@/types/database";

export function sanitizeWhatsAppNumber(phone: string): string {
  return phone.replace(/[^\d]/g, "");
}

export function formatCurrency(price: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatMileage(mileage: number, unit = "km"): string {
  return `${new Intl.NumberFormat("en-US").format(mileage)} ${unit}`;
}

export function buildCarWhatsAppUrl(
  whatsappNumber: string,
  car: Pick<Car, "name" | "brand" | "model" | "year" | "price" | "currency" | "slug">,
  siteUrl?: string
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const origin =
    siteUrl ||
    (typeof window !== "undefined" ? window.location.origin : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000");
  const carUrl = `${origin.replace(/\/$/, "")}/cars/${car.slug}`;
  const formattedPrice = formatCurrency(car.price, car.currency);

  const message = [
    "Hello! I am interested in this vehicle.",
    "",
    `Car: ${car.name}`,
    `Brand: ${car.brand}`,
    `Model: ${car.model}`,
    `Year: ${car.year}`,
    `Price: ${formattedPrice}`,
    `Website: ${carUrl}`,
    "",
    "Please provide more details about availability and booking.",
  ].join("\n");

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(whatsappNumber: string, customMessage?: string): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text =
    customMessage ||
    "Hello! I would like to inquire about the vehicles currently available in your showroom.";
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

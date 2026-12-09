import type { Car } from "@/types/database";

export const OFFICIAL_WHATSAPP_NUMBER = "+91 9239132843";
export const OFFICIAL_WHATSAPP_DIGITS = "919239132843";
export const OFFICIAL_TEL_HREF = "tel:+919239132843";

export const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfqv4vm6pF1GOgpvsMwC8vdrQMREWNHtIAGirfTsht_itzioA/viewform?usp=hero";

export const GOOGLE_FORM_EMBED_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfqv4vm6pF1GOgpvsMwC8vdrQMREWNHtIAGirfTsht_itzioA/viewform?embedded=true";

export function sanitizeWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/[^\d]/g, "");
  if (!digits) return OFFICIAL_WHATSAPP_DIGITS;
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function buildTelHref(phone: string): string {
  const digits = sanitizeWhatsAppNumber(phone);
  return `tel:+${digits}`;
}

export function formatCurrency(price: number, currency = "INR"): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatMileage(mileage: number, unit = "km"): string {
  return `${new Intl.NumberFormat("en-US").format(mileage)} ${unit}`;
}

export function getCarWhatsAppLabel(
  car: Pick<Car, "name" | "model">
): string {
  const nameLower = car.name.toLowerCase();
  const modelLower = (car.model || "").toLowerCase();

  if (nameLower.includes("nexon") && modelLower.includes("sunroof")) {
    return `${car.name} Sunroof`;
  }
  if (!car.model || modelLower === nameLower || nameLower.includes(modelLower)) {
    return car.name;
  }
  return `${car.name} (${car.model})`;
}

export function buildCarWhatsAppUrl(
  whatsappNumber: string,
  car: Pick<Car, "name" | "brand" | "model" | "year" | "price" | "currency" | "slug">
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const label = getCarWhatsAppLabel(car);
  const message = `Hello SAASTA, I am interested in renting ${label}. Please share the available dates, rental price and booking details.`;

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(
  whatsappNumber: string,
  customMessage?: string
): string {
  const cleanNumber = sanitizeWhatsAppNumber(whatsappNumber);
  const text =
    customMessage ||
    "Hello SAASTA, I am interested in renting a self-drive car. Please share the available cars, rental prices and booking details.";
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(text)}`;
}

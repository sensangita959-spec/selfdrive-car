import type { Car, WebsiteSettings } from "@/types/database";
import { OFFICIAL_WHATSAPP_NUMBER } from "@/lib/whatsapp";

export const BUSINESS_LOCATION_NAME = "SILIGURI SELF DRIVE CAR RENTAL SERVICE";
export const BUSINESS_LOCATION_AREA = "Siliguri, West Bengal (Location Pin Verified via Google)";
export const BUSINESS_MAPS_SHARE_URL = "https://share.google/0CximROyQRmEfM5X1";
export const BUSINESS_MAPS_EMBED_URL =
  "https://www.google.com/maps?q=SILIGURI+SELF+DRIVE+CAR+RENTAL+SERVICE+Siliguri+West+Bengal&output=embed";

export const DEFAULT_WEBSITE_SETTINGS: WebsiteSettings = {
  id: 1,
  showroom_name: "SAASTA",
  logo_url: "",
  whatsapp_number: OFFICIAL_WHATSAPP_NUMBER,
  phone_number: OFFICIAL_WHATSAPP_NUMBER,
  email: "",
  address: `${BUSINESS_LOCATION_NAME}, Siliguri, West Bengal`,
  google_maps_url: BUSINESS_MAPS_SHARE_URL,
  facebook_url: "",
  instagram_url: "",
  youtube_url: "",
  opening_hours: "Contact us for booking availability.",
  homepage_headline: "Find Your Perfect Ride. Drive Your Freedom.",
  homepage_description:
    "Experience comfortable, affordable and reliable self-drive car rentals. Choose your favourite vehicle and enjoy every journey with complete freedom.",
  about_content:
    "At SAASTA, we believe every journey should be comfortable, affordable and convenient. We provide quality self-drive rental cars at competitive prices so you can travel on your own terms.",
  updated_at: "2026-12-09T00:00:00.000Z",
};

export interface ShowroomCarSeed {
  id: string;
  slug: string;
  brand: string;
  name: string;
  model: string;
  folderName: string;
  preferredCoverFile?: string;
  description: string;
  exterior_details?: string;
  interior_details?: string;
  status: Car["status"];
  is_featured: boolean;
  is_visible: boolean;
  created_at: string;
}

export const SHOWROOM_CAR_DEFINITIONS: ShowroomCarSeed[] = [
  {
    id: "car-tata-nexon-sunroof",
    slug: "tata-nexon-sunroof",
    brand: "Tata",
    name: "Tata Nexon",
    model: "Sunroof Variant",
    folderName: "Nexon",
    preferredCoverFile: "Sunlit White Tata Nexon Front View.png",
    description:
      "Well-maintained Tata Nexon Sunroof variant available for self-drive rental. Enjoy a commanding SUV stance, electric sunroof, and comfortable highway cruising. Book now or message SAASTA on WhatsApp to check availability for your travel dates.",
    exterior_details:
      "White exterior finish, factory electric sunroof, LED DRLs, and high SUV ground clearance.",
    status: "AVAILABLE",
    is_featured: true,
    is_visible: true,
    created_at: "2026-12-08T10:05:00.000Z",
  },
  {
    id: "car-hyundai-i20-active-sport",
    slug: "hyundai-i20-active-sport-top-model",
    brand: "Hyundai",
    name: "Hyundai i20 Active Sport",
    model: "Top Model",
    folderName: "Hundai I-20",
    description:
      "Hyundai i20 Active Sport Top Model ready for self-drive trips in and around Siliguri. Smooth handling, sporty crossover cladding, and comfortable cabin space for every journey.",
    exterior_details:
      "Crossover body cladding, silver roof rails, alloy wheels, and projector headlamps.",
    status: "AVAILABLE",
    is_featured: true,
    is_visible: true,
    created_at: "2026-12-08T10:04:00.000Z",
  },
  {
    id: "car-hyundai-i20-asta",
    slug: "hyundai-i20-asta",
    brand: "Hyundai",
    name: "Hyundai i20 Asta",
    model: "Asta",
    folderName: "hubdai I-20 (white)",
    description:
      "Clean white Hyundai i20 Asta hatchback available for daily and outstation self-drive rentals. Ideal for city drives, business travel, and weekend getaways.",
    exterior_details:
      "Pearl white exterior, swept-back headlamps, and refined hatchback styling.",
    status: "AVAILABLE",
    is_featured: true,
    is_visible: true,
    created_at: "2026-12-08T10:03:00.000Z",
  },
  {
    id: "car-renault-kwid",
    slug: "renault-kwid",
    brand: "Renault",
    name: "Renault Kwid",
    model: "Kwid",
    folderName: "Quite",
    description:
      "Fuel-efficient Renault Kwid in metallic teal blue, built for effortless city driving and budget-friendly self-drive rentals. Message SAASTA on WhatsApp to reserve your dates.",
    exterior_details:
      "Metallic teal blue finish, SUV-inspired grille, and compact city footprint.",
    status: "AVAILABLE",
    is_featured: true,
    is_visible: true,
    created_at: "2026-12-08T10:02:00.000Z",
  },
  {
    id: "car-tata-punch",
    slug: "tata-punch",
    brand: "Tata",
    name: "Tata Punch",
    model: "Punch",
    folderName: "tata-punch",
    description:
      "Tata Punch micro-SUV in Daytona Grey available for self-drive rental. Elevated driving position, sturdy build quality, and five verified photographs in the gallery.",
    exterior_details:
      "Daytona Grey finish, split LED DRL signature, high ground clearance, and roof rails.",
    status: "AVAILABLE",
    is_featured: true,
    is_visible: true,
    created_at: "2026-12-08T10:01:00.000Z",
  },
];

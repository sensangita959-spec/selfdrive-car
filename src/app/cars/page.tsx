import type { Metadata } from "next";
import { getPublicCars, getWebsiteSettings } from "@/lib/data";
import { CarCatalogClient } from "@/components/cars/CarCatalogClient";

export const metadata: Metadata = {
  title: "Available Cars & Curated Inventory",
  description:
    "Browse certified luxury, exotic, and performance vehicles currently curated in our showroom.",
};

export const dynamic = "force-dynamic";

interface CarsPageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function CarsPage({ searchParams }: CarsPageProps) {
  const params = await searchParams;
  const [{ data: cars }, { data: settings }] = await Promise.all([
    getPublicCars(),
    getWebsiteSettings(),
  ]);

  return (
    <div className="bg-obsidian-900 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-400">
            Showroom Collection
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-ivory-50 sm:text-6xl">
            Curated Luxury Inventory
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ivory-300/80">
            Explore every vehicle in our gallery. Filter by marque, powertrain, year, or live availability status and connect directly with our specialists via WhatsApp.
          </p>
        </div>

        <div className="mt-12">
          <CarCatalogClient
            cars={cars}
            whatsappNumber={settings.whatsapp_number}
            initialStatus={params.status}
          />
        </div>
      </div>
    </div>
  );
}

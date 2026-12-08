import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { getPublicCars, getWebsiteSettings } from "@/lib/data";
import { CarCatalogClient } from "@/components/cars/CarCatalogClient";

export const metadata: Metadata = {
  title: "Available Self-Drive Cars",
  description:
    "Browse well-maintained self-drive rental cars starting from ₹1,500 per day with SAASTA SELFDRIVE CAR RENTAL SERVICE.",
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
    <div className="bg-[#080808] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#D9BB62]/45 bg-[#D9BB62]/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#EFE09B]">
            <Sparkles className="h-3.5 w-3.5 text-[#D9BB62]" />
            <span>CAR RENTALS STARTING FROM ₹1,500 PER DAY</span>
          </div>
          <h1 className="mt-4 font-display text-4xl font-semibold text-white sm:text-6xl">
            Available Self-Drive Fleet
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#B8B8B8]">
            Explore our well-maintained self-drive vehicles. Check availability, view photo galleries, or message SAASTA directly on WhatsApp to book your ride.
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

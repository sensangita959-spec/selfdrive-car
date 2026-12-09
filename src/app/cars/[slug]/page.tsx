import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CarFront,
  FileText,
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
import { buildCarWhatsAppUrl, buildTelHref, formatCurrency, formatMileage } from "@/lib/whatsapp";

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

  const cover =
    car.car_images?.[0]?.image_url ||
    "/images/Nexon/Sunlit White Tata Nexon Front View.png";

  const titlePrefix = car.year ? `${car.year} ` : "";
  return {
    title: `${titlePrefix}${car.name} — ${car.model}`,
    description: car.description,
    openGraph: {
      title: `${titlePrefix}${car.name} (${car.model}) | SAASTA Selfdrive`,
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
  const telHref = buildTelHref(settings.phone_number || settings.whatsapp_number);

  const relatedCars = allCars
    .filter((c) => c.id !== car.id && c.status === "AVAILABLE")
    .slice(0, 3);

  const specs = [
    { label: "Brand", value: car.brand, icon: CarFront },
    { label: "Variant", value: car.model, icon: ShieldCheck },
    ...(car.year ? [{ label: "Model Year", value: String(car.year), icon: Calendar }] : []),
    ...(car.fuel_type ? [{ label: "Fuel Type", value: car.fuel_type, icon: Fuel }] : []),
    ...(car.transmission
      ? [{ label: "Transmission", value: car.transmission, icon: Settings2 }]
      : []),
    ...(car.mileage != null
      ? [
          {
            label: "Mileage",
            value: formatMileage(car.mileage, car.mileage_unit),
            icon: Gauge,
          },
        ]
      : []),
    ...(car.engine_capacity
      ? [{ label: "Engine", value: car.engine_capacity, icon: Settings2 }]
      : []),
    ...(car.seating_capacity
      ? [
          {
            label: "Seating",
            value: `${car.seating_capacity} Passengers`,
            icon: Users,
          },
        ]
      : []),
  ];

  return (
    <div className="bg-[var(--bg-main)] py-12 transition-colors duration-250 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/cars"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)] transition hover:text-[var(--gold-accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Available Cars</span>
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <CarGallery images={car.car_images ?? []} carName={car.name} />
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]">
                  {car.brand}
                  {car.year ? ` • ${car.year}` : ""}
                </span>
                <AvailabilityBadge status={car.status} size="md" />
              </div>

              <h1 className="mt-3 font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
                {car.name}
              </h1>
              <p className="mt-1 text-base text-[var(--text-secondary)]">{car.model}</p>

              <div className="mt-6 border-y border-[var(--border-subtle)] py-5">
                {car.price != null ? (
                  <>
                    <div className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                      Self-Drive Rental Rate
                    </div>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-3xl font-semibold text-[var(--gold-accent)] sm:text-4xl">
                        {formatCurrency(car.price, car.currency)}
                      </span>
                      <span className="text-xs uppercase tracking-wider text-[var(--text-secondary)]">
                        / day
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="text-sm font-medium text-[var(--gold-accent)]">
                    Rentals starting from ₹1,500 / day — Message or call SAASTA for exact trip rates.
                  </div>
                )}
              </div>

              <div className="mt-7 space-y-3">
                {isAvailable ? (
                  <>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gold-gradient px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#080808] shadow-gold transition-all duration-250 hover:-translate-y-0.5 hover:scale-[1.01]"
                    >
                      <MessageCircle className="h-5 w-5" />
                      <span>Book on WhatsApp</span>
                    </a>
                    <a
                      href={telHref}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-gold)] bg-[var(--bg-secondary)] px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--gold-accent)] transition hover:scale-[1.01]"
                    >
                      <Phone className="h-4 w-4" />
                      <span>Call Now: {settings.whatsapp_number}</span>
                    </a>
                    <Link
                      href="/#enquiry-section"
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-6 py-3.5 text-sm font-medium text-[var(--text-primary)] transition hover:border-[var(--border-gold)]"
                    >
                      <FileText className="h-4 w-4 text-[var(--gold-accent)]" />
                      <span>Open Booking Enquiry Form</span>
                    </Link>
                    <p className="text-center text-xs leading-relaxed text-[var(--text-secondary)]">
                      Official WhatsApp &amp; Call: {settings.whatsapp_number}. Booking confirmation is finalized directly with our rental team.
                    </p>
                  </>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#B8B8B8]/50"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>Currently Unavailable</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)] sm:text-3xl">
                Rental Overview
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-[var(--text-body)]">
                {car.description}
              </p>
            </section>

            {(car.exterior_details || car.interior_details) && (
              <div className="grid gap-6 sm:grid-cols-2">
                {car.exterior_details && (
                  <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card">
                    <h3 className="font-display text-xl font-semibold text-[var(--gold-accent)]">
                      Exterior Highlights
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-body)]">
                      {car.exterior_details}
                    </p>
                  </section>
                )}

                {car.interior_details && (
                  <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card">
                    <h3 className="font-display text-xl font-semibold text-[var(--gold-accent)]">
                      Interior Highlights
                    </h3>
                    <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-[var(--text-body)]">
                      {car.interior_details}
                    </p>
                  </section>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-7 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                Vehicle Information
              </h2>
              <dl className="mt-6 divide-y divide-[var(--border-subtle)]">
                {specs.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-3.5 text-sm"
                    >
                      <dt className="flex items-center gap-2.5 text-[var(--text-secondary)]">
                        <Icon className="h-4 w-4 text-[var(--gold-accent)]" />
                        <span>{spec.label}</span>
                      </dt>
                      <dd className="text-right font-medium text-[var(--text-primary)]">{spec.value}</dd>
                    </div>
                  );
                })}
                <div className="flex items-center justify-between gap-4 py-3.5 text-sm">
                  <dt className="flex items-center gap-2.5 text-[var(--text-secondary)]">
                    <ShieldCheck className="h-4 w-4 text-[var(--gold-accent)]" />
                    <span>Gallery Photos</span>
                  </dt>
                  <dd className="text-right font-medium text-[var(--text-primary)]">
                    {car.car_images?.length ?? 0} Photos
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>

        {relatedCars.length > 0 && (
          <section className="mt-20 border-t border-[var(--border-subtle)] pt-16">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-accent)]">
                  More Rental Options
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[var(--text-primary)]">
                  Other Available Cars
                </h2>
              </div>
              <Link
                href="/cars"
                className="text-sm font-medium text-[var(--gold-accent)] hover:underline"
              >
                View Full Collection →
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

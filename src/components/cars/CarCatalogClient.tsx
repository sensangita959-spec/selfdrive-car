"use client";

import { useMemo, useState } from "react";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { Car } from "@/types/database";
import { CarCard } from "./CarCard";

interface CarCatalogClientProps {
  cars: Car[];
  whatsappNumber: string;
  initialStatus?: string;
}

type SortOption = "newest" | "price_asc" | "price_desc";

export function CarCatalogClient({
  cars,
  whatsappNumber,
  initialStatus = "ALL",
}: CarCatalogClientProps) {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("ALL");
  const [priceRange, setPriceRange] = useState("ALL");
  const [year, setYear] = useState("ALL");
  const [fuelType, setFuelType] = useState("ALL");
  const [transmission, setTransmission] = useState("ALL");
  const [availability, setAvailability] = useState(
    ["AVAILABLE", "NOT AVAILABLE", "SOLD"].includes(initialStatus)
      ? initialStatus
      : "ALL"
  );
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const brands = useMemo(
    () => Array.from(new Set(cars.map((c) => c.brand))).sort(),
    [cars]
  );
  const years = useMemo(
    () => Array.from(new Set(cars.map((c) => c.year))).sort((a, b) => b - a),
    [cars]
  );
  const fuelTypes = useMemo(
    () => Array.from(new Set(cars.map((c) => c.fuel_type))).sort(),
    [cars]
  );
  const transmissions = useMemo(
    () => Array.from(new Set(cars.map((c) => c.transmission))).sort(),
    [cars]
  );

  const filteredCars = useMemo(() => {
    const q = search.trim().toLowerCase();

    const matches = cars.filter((car) => {
      if (q) {
        const hay = `${car.name} ${car.brand} ${car.model} ${car.year} ${car.engine_capacity}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (brand !== "ALL" && car.brand !== brand) return false;
      if (year !== "ALL" && String(car.year) !== year) return false;
      if (fuelType !== "ALL" && car.fuel_type !== fuelType) return false;
      if (transmission !== "ALL" && car.transmission !== transmission) return false;
      if (availability !== "ALL" && car.status !== availability) return false;

      if (priceRange === "UNDER_150K" && car.price >= 150000) return false;
      if (priceRange === "150K_225K" && (car.price < 150000 || car.price > 225000)) return false;
      if (priceRange === "225K_300K" && (car.price < 225000 || car.price > 300000)) return false;
      if (priceRange === "OVER_300K" && car.price <= 300000) return false;

      return true;
    });

    return [...matches].sort((a, b) => {
      if (sortBy === "price_asc") return a.price - b.price;
      if (sortBy === "price_desc") return b.price - a.price;
      return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    });
  }, [cars, search, brand, priceRange, year, fuelType, transmission, availability, sortBy]);

  const hasActiveFilters =
    search !== "" ||
    brand !== "ALL" ||
    priceRange !== "ALL" ||
    year !== "ALL" ||
    fuelType !== "ALL" ||
    transmission !== "ALL" ||
    availability !== "ALL";

  const resetFilters = () => {
    setSearch("");
    setBrand("ALL");
    setPriceRange("ALL");
    setYear("ALL");
    setFuelType("ALL");
    setTransmission("ALL");
    setAvailability("ALL");
    setSortBy("newest");
  };

  return (
    <div className="space-y-8">
      {/* Search + Sort + Mobile Toggle Bar */}
      <div className="rounded-2xl border border-white/10 bg-obsidian-850/90 p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by car name, brand, or model (e.g. Porsche, AMG, GT3)..."
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 py-3 pl-11 pr-4 text-sm text-ivory-50 placeholder:text-ivory-300/40 focus:border-gold-500 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowMobileFilters((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian-950 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-100 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-gold-400" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-cars" className="text-xs uppercase tracking-[0.14em] text-ivory-300/70">
                Sort
              </label>
              <select
                id="sort-cars"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="rounded-xl border border-white/10 bg-obsidian-950 px-3.5 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
              >
                <option value="newest">Newest First</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div
          className={`mt-5 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2 lg:grid-cols-6 ${
            showMobileFilters ? "grid" : "hidden lg:grid"
          }`}
        >
          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300/70">
              Brand
            </label>
            <select
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="ALL">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300/70">
              Price Range
            </label>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="ALL">Any Price</option>
              <option value="UNDER_150K">Under $150,000</option>
              <option value="150K_225K">$150,000 – $225,000</option>
              <option value="225K_300K">$225,000 – $300,000</option>
              <option value="OVER_300K">Over $300,000</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300/70">
              Year
            </label>
            <select
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="ALL">All Years</option>
              {years.map((y) => (
                <option key={y} value={String(y)}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300/70">
              Fuel Type
            </label>
            <select
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="ALL">All Fuel Types</option>
              {fuelTypes.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300/70">
              Transmission
            </label>
            <select
              value={transmission}
              onChange={(e) => setTransmission(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="ALL">All Transmissions</option>
              {transmissions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-medium uppercase tracking-[0.14em] text-ivory-300/70">
              Availability
            </label>
            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="ALL">All Statuses</option>
              <option value="AVAILABLE">Available</option>
              <option value="NOT AVAILABLE">Not Available</option>
              <option value="SOLD">Sold</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-ivory-300/80">
        <p>
          Showing <span className="font-semibold text-gold-300">{filteredCars.length}</span>{" "}
          of {cars.length} showroom vehicles
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/35 bg-gold-500/10 px-3.5 py-1.5 text-xs font-medium text-gold-300 transition hover:bg-gold-500/20"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Cars Grid */}
      {filteredCars.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredCars.map((car, index) => (
            <CarCard
              key={car.id}
              car={car}
              whatsappNumber={whatsappNumber}
              index={index}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/10 bg-obsidian-850 p-14 text-center">
          <h3 className="font-display text-2xl font-semibold text-ivory-50">
            No Matching Vehicles Found
          </h3>
          <p className="mt-2 text-sm text-ivory-300/75">
            Adjust your filters or search criteria to explore our remaining luxury inventory.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold text-obsidian-950"
          >
            <RotateCcw className="h-4 w-4" />
            Show All Vehicles
          </button>
        </div>
      )}
    </div>
  );
}

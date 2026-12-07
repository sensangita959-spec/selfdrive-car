"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Loader2,
  Plus,
  Save,
  Star,
  Trash2,
  Upload,
} from "lucide-react";
import type { Car, CarStatus } from "@/types/database";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { SHOWROOM_MEDIA_BUCKET } from "@/lib/supabase/config";

interface DraftImage {
  id?: string;
  image_url: string;
  storage_path: string | null;
  alt_text: string;
  is_cover: boolean;
  file?: File;
}

interface CarEditorProps {
  initialCar?: Car | null;
  onSaved: () => void;
  onCancel: () => void;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function CarEditor({ initialCar, onSaved, onCancel }: CarEditorProps) {
  const isEditing = Boolean(initialCar);

  const [brand, setBrand] = useState(initialCar?.brand ?? "");
  const [name, setName] = useState(initialCar?.name ?? "");
  const [model, setModel] = useState(initialCar?.model ?? "");
  const [year, setYear] = useState(String(initialCar?.year ?? new Date().getFullYear()));
  const [price, setPrice] = useState(String(initialCar?.price ?? ""));
  const [currency, setCurrency] = useState(initialCar?.currency ?? "USD");
  const [fuelType, setFuelType] = useState(initialCar?.fuel_type ?? "Petrol");
  const [transmission, setTransmission] = useState(
    initialCar?.transmission ?? "Automatic"
  );
  const [mileage, setMileage] = useState(String(initialCar?.mileage ?? "0"));
  const [mileageUnit, setMileageUnit] = useState(initialCar?.mileage_unit ?? "km");
  const [engineCapacity, setEngineCapacity] = useState(
    initialCar?.engine_capacity ?? ""
  );
  const [seatingCapacity, setSeatingCapacity] = useState(
    String(initialCar?.seating_capacity ?? "4")
  );
  const [exteriorDetails, setExteriorDetails] = useState(
    initialCar?.exterior_details ?? ""
  );
  const [interiorDetails, setInteriorDetails] = useState(
    initialCar?.interior_details ?? ""
  );
  const [description, setDescription] = useState(initialCar?.description ?? "");
  const [status, setStatus] = useState<CarStatus>(initialCar?.status ?? "AVAILABLE");
  const [isFeatured, setIsFeatured] = useState(initialCar?.is_featured ?? false);
  const [isVisible, setIsVisible] = useState(initialCar?.is_visible ?? true);

  const [images, setImages] = useState<DraftImage[]>(
    () =>
      initialCar?.car_images?.map((img) => ({
        id: img.id,
        image_url: img.image_url,
        storage_path: img.storage_path,
        alt_text: img.alt_text,
        is_cover: img.is_cover,
      })) ?? []
  );
  const [removedStoragePaths, setRemovedStoragePaths] = useState<string[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const newDrafts: DraftImage[] = files.map((file, idx) => ({
      image_url: URL.createObjectURL(file),
      storage_path: null,
      alt_text: `${name || "Vehicle"} photo`,
      is_cover: images.length === 0 && idx === 0,
      file,
    }));

    setImages((prev) => [...prev, ...newDrafts]);
    e.target.value = "";
  };

  const handleAddImageUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    setImages((prev) => [
      ...prev,
      {
        image_url: trimmed,
        storage_path: null,
        alt_text: `${name || "Vehicle"} photo`,
        is_cover: prev.length === 0,
      },
    ]);
    setUrlInput("");
  };

  const setCover = (index: number) => {
    setImages((prev) =>
      prev.map((img, i) => ({ ...img, is_cover: i === index }))
    );
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    setImages((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => {
      const target = prev[index];
      if (target?.storage_path) {
        setRemovedStoragePaths((paths) => [...paths, target.storage_path!]);
      }
      const next = prev.filter((_, i) => i !== index);
      if (next.length > 0 && !next.some((img) => img.is_cover)) {
        next[0] = { ...next[0], is_cover: true };
      }
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!brand.trim() || !name.trim() || !model.trim()) {
      setError("Brand, Car Name, and Model are required.");
      return;
    }

    const numericYear = Number(year);
    const numericPrice = Number(price);
    const numericMileage = Number(mileage);
    const numericSeats = Number(seatingCapacity);

    if (!Number.isFinite(numericYear) || numericYear < 1950 || numericYear > 2100) {
      setError("Please enter a valid manufacturing year.");
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice < 0) {
      setError("Please enter a valid price.");
      return;
    }

    const supabase = createBrowserSupabaseClient();
    if (!supabase) {
      setError("Supabase client unavailable.");
      return;
    }

    setSaving(true);
    try {
      const generatedSlug =
        initialCar?.slug ||
        `${slugify(`${brand}-${name}-${numericYear}`)}-${Math.random()
          .toString(36)
          .slice(2, 6)}`;

      const carPayload = {
        slug: generatedSlug,
        brand: brand.trim(),
        name: name.trim(),
        model: model.trim(),
        year: numericYear,
        price: numericPrice,
        currency: currency.trim() || "USD",
        fuel_type: fuelType.trim(),
        transmission: transmission.trim(),
        mileage: Number.isFinite(numericMileage) ? numericMileage : 0,
        mileage_unit: mileageUnit.trim() || "km",
        engine_capacity: engineCapacity.trim(),
        seating_capacity: Number.isFinite(numericSeats) ? numericSeats : 4,
        exterior_details: exteriorDetails.trim(),
        interior_details: interiorDetails.trim(),
        description: description.trim(),
        status,
        is_featured: isFeatured,
        is_visible: isVisible,
      };

      let carId = initialCar?.id;

      if (isEditing && carId) {
        const { error: updateErr } = await supabase
          .from("cars")
          .update(carPayload)
          .eq("id", carId);
        if (updateErr) throw updateErr;
      } else {
        const { data: inserted, error: insertErr } = await supabase
          .from("cars")
          .insert(carPayload)
          .select("id")
          .single();
        if (insertErr || !inserted) throw insertErr || new Error("Failed to create car");
        carId = inserted.id;
      }

      // Delete removed storage objects
      if (removedStoragePaths.length > 0) {
        await supabase.storage
          .from(SHOWROOM_MEDIA_BUCKET)
          .remove(removedStoragePaths);
      }

      // Upload new image files and prepare car_images records
      const finalImages: {
        car_id: string;
        image_url: string;
        storage_path: string | null;
        alt_text: string;
        is_cover: boolean;
        sort_order: number;
      }[] = [];

      for (let i = 0; i < images.length; i++) {
        const img = images[i];
        let imageUrl = img.image_url;
        let storagePath = img.storage_path;

        if (img.file) {
          const ext = img.file.name.split(".").pop()?.toLowerCase() || "jpg";
          const filePath = `cars/${carId}/${Date.now()}-${i}.${ext}`;
          const { error: uploadErr } = await supabase.storage
            .from(SHOWROOM_MEDIA_BUCKET)
            .upload(filePath, img.file, { upsert: true });

          if (uploadErr) {
            throw new Error(`Image upload failed: ${uploadErr.message}`);
          }

          const { data: publicUrlData } = supabase.storage
            .from(SHOWROOM_MEDIA_BUCKET)
            .getPublicUrl(filePath);

          imageUrl = publicUrlData.publicUrl;
          storagePath = filePath;
        }

        finalImages.push({
          car_id: carId!,
          image_url: imageUrl,
          storage_path: storagePath,
          alt_text: img.alt_text || `${name} image ${i + 1}`,
          is_cover: img.is_cover,
          sort_order: i,
        });
      }

      // Replace car_images rows cleanly
      const { error: delImgErr } = await supabase
        .from("car_images")
        .delete()
        .eq("car_id", carId);
      if (delImgErr) throw delImgErr;

      if (finalImages.length > 0) {
        const { error: insImgErr } = await supabase
          .from("car_images")
          .insert(finalImages);
        if (insImgErr) throw insImgErr;
      }

      onSaved();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save vehicle.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-ivory-50">
            {isEditing ? `Edit Vehicle: ${initialCar?.name}` : "Add New Vehicle"}
          </h2>
          <p className="mt-1 text-xs text-ivory-300/70">
            Complete all specifications and upload high-resolution gallery photographs.
          </p>
        </div>

        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-200 hover:border-gold-500/50"
        >
          Cancel
        </button>
      </div>

      {/* Core Identification & Pricing */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Car Brand *
          </label>
          <input
            required
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            placeholder="Porsche"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Car Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Porsche 911 Turbo S"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Model / Trim *
          </label>
          <input
            required
            value={model}
            onChange={(e) => setModel(e.target.value)}
            placeholder="992 Coupe PDK"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Manufacturing Year *
          </label>
          <input
            type="number"
            required
            min={1950}
            max={2100}
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Price ({currency}) *
          </label>
          <input
            type="number"
            required
            min={0}
            step="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="248500"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Currency
          </label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="AED">AED</option>
            <option value="INR">INR (₹)</option>
          </select>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Fuel Type *
          </label>
          <select
            value={fuelType}
            onChange={(e) => setFuelType(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          >
            <option value="Petrol">Petrol</option>
            <option value="Diesel">Diesel</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Plug-in Hybrid">Plug-in Hybrid</option>
            <option value="Electric">Electric</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Transmission *
          </label>
          <input
            required
            value={transmission}
            onChange={(e) => setTransmission(e.target.value)}
            placeholder="8-Speed PDK Automatic"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2">
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
              Mileage
            </label>
            <input
              type="number"
              min={0}
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
              Unit
            </label>
            <select
              value={mileageUnit}
              onChange={(e) => setMileageUnit(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-3 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
            >
              <option value="km">km</option>
              <option value="mi">mi</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Engine Capacity
          </label>
          <input
            value={engineCapacity}
            onChange={(e) => setEngineCapacity(e.target.value)}
            placeholder="3.7L Twin-Turbo Flat-6 (640 HP)"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Seating Capacity
          </label>
          <input
            type="number"
            min={1}
            max={12}
            value={seatingCapacity}
            onChange={(e) => setSeatingCapacity(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Availability Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as CarStatus)}
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          >
            <option value="AVAILABLE">AVAILABLE</option>
            <option value="NOT AVAILABLE">NOT AVAILABLE</option>
            <option value="SOLD">SOLD</option>
          </select>
        </div>
      </div>

      {/* Descriptions */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Exterior Details
          </label>
          <textarea
            rows={3}
            value={exteriorDetails}
            onChange={(e) => setExteriorDetails(e.target.value)}
            placeholder="Paint finish, wheel package, carbon exterior options, ceramic brakes..."
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
            Interior Details
          </label>
          <textarea
            rows={3}
            value={interiorDetails}
            onChange={(e) => setInteriorDetails(e.target.value)}
            placeholder="Upholstery, audio system, trim, comfort & sport seating..."
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
          Full Vehicle Description
        </label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe provenance, service records, driving character, and showroom condition..."
          className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
        />
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-6 rounded-xl border border-white/10 bg-obsidian-950/70 p-4">
        <label className="flex cursor-pointer items-center gap-3 text-sm text-ivory-100">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="h-4 w-4 accent-[#C9A84C]"
          />
          <span>Feature on Homepage</span>
        </label>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-ivory-100">
          <input
            type="checkbox"
            checked={isVisible}
            onChange={(e) => setIsVisible(e.target.checked)}
            className="h-4 w-4 accent-[#C9A84C]"
          />
          <span>Visible on Public Showroom (keep checked to display Sold cars publicly)</span>
        </label>
      </div>

      {/* Multiple Image Upload & Gallery Ordering */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-obsidian-950/60 p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-gold-300">
              <ImagePlus className="h-4 w-4" />
              Vehicle Photography ({images.length})
            </h3>
            <p className="mt-1 text-xs text-ivory-300/65">
              Upload multiple images to Supabase Storage or attach existing URLs. Mark one image as the cover photo.
            </p>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gold-gradient px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold">
            <Upload className="h-4 w-4" />
            <span>Upload Photos</span>
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleFileSelect}
              className="hidden"
            />
          </label>
        </div>

        {/* Optional URL Attachment */}
        <div className="flex gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            placeholder="Or paste an image URL (https://... or /images/...)"
            className="flex-1 rounded-xl border border-white/10 bg-obsidian-900 px-4 py-2.5 text-xs text-ivory-50 focus:border-gold-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddImageUrl}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-ivory-100 hover:border-gold-500/50"
          >
            <Plus className="h-3.5 w-3.5" />
            Add URL
          </button>
        </div>

        {images.length > 0 && (
          <div className="grid gap-4 pt-2 sm:grid-cols-2 lg:grid-cols-4">
            {images.map((img, idx) => (
              <div
                key={`${img.image_url}-${idx}`}
                className={`overflow-hidden rounded-xl border bg-obsidian-900 ${
                  img.is_cover ? "border-gold-400" : "border-white/10"
                }`}
              >
                <div className="relative aspect-[16/10] w-full bg-black">
                  <Image
                    src={img.image_url}
                    alt={img.alt_text || "Vehicle preview"}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                  {img.is_cover && (
                    <span className="absolute left-2 top-2 rounded-full bg-gold-500 px-2.5 py-0.5 text-[10px] font-bold uppercase text-obsidian-950">
                      Cover
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-1 p-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(idx, -1)}
                      disabled={idx === 0}
                      title="Move Left"
                      className="rounded-lg border border-white/10 p-1.5 text-ivory-200 hover:border-gold-500/50 disabled:opacity-30"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(idx, 1)}
                      disabled={idx === images.length - 1}
                      title="Move Right"
                      className="rounded-lg border border-white/10 p-1.5 text-ivory-200 hover:border-gold-500/50 disabled:opacity-30"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    {!img.is_cover && (
                      <button
                        type="button"
                        onClick={() => setCover(idx)}
                        title="Set as Cover"
                        className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2 py-1 text-[11px] text-gold-300 hover:border-gold-400"
                      >
                        <Star className="h-3 w-3" />
                        Cover
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => removeImage(idx)}
                      title="Remove Photo"
                      className="rounded-lg border border-rose-500/25 p-1.5 text-rose-300 hover:bg-rose-500/15"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-950/50 px-4 py-3 text-xs text-rose-200">
          {error}
        </div>
      )}

      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-ivory-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-7 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold disabled:opacity-60"
        >
          {saving ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Saving Vehicle...
            </>
          ) : (
            <>
              <Save className="h-4 w-4" />
              {isEditing ? "Save Changes" : "Publish Vehicle"}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

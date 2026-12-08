"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import type { CarImage } from "@/types/database";

interface CarGalleryProps {
  images: CarImage[];
  carName: string;
}

const FALLBACK_IMAGE = "/images/Nexon/Sunlit White Tata Nexon Front View.png";

export function CarGallery({ images, carName }: CarGalleryProps) {
  const gallery =
    images.length > 0
      ? images
      : [
          {
            id: "fallback",
            car_id: "",
            image_url: FALLBACK_IMAGE,
            storage_path: null,
            alt_text: carName,
            is_cover: true,
            sort_order: 0,
            created_at: "",
          },
        ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const prev = useCallback(() => {
    setActiveIndex((i) => (i === 0 ? gallery.length - 1 : i - 1));
  }, [gallery.length]);

  const next = useCallback(() => {
    setActiveIndex((i) => (i === gallery.length - 1 ? 0 : i + 1));
  }, [gallery.length]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, prev, next]);

  const current = gallery[activeIndex] ?? gallery[0];

  return (
    <div className="space-y-4">
      {/* Main Viewport */}
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.image_url + activeIndex}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.35 }}
            transition={{ duration: 0.25 }}
            className="relative h-full w-full"
          >
            <Image
              src={current.image_url}
              alt={current.alt_text || carName}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-obsidian-950/75 text-ivory-50 backdrop-blur-md transition hover:border-gold-500/60 hover:text-gold-300"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next photo"
              className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-obsidian-950/75 text-ivory-50 backdrop-blur-md transition hover:border-gold-500/60 hover:text-gold-300"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-obsidian-950/80 px-3.5 py-1 text-xs font-medium text-ivory-100 backdrop-blur-md">
          {activeIndex + 1} / {gallery.length}
        </div>

        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          aria-label="Open full-screen photo gallery"
          className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950/80 px-3.5 py-1.5 text-xs font-medium text-ivory-100 backdrop-blur-md transition hover:border-gold-500/60 hover:text-gold-300"
        >
          <Expand className="h-3.5 w-3.5" />
          <span>Expand</span>
        </button>
      </div>

      {/* Thumbnails */}
      {gallery.length > 1 && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
          {gallery.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={img.id + idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative aspect-[16/10] overflow-hidden rounded-xl border transition-all ${
                  active
                    ? "border-gold-400 ring-2 ring-gold-500/35"
                    : "border-white/10 opacity-65 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.image_url}
                  alt={img.alt_text || `${carName} thumbnail ${idx + 1}`}
                  fill
                  sizes="150px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-lg"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-obsidian-900 text-ivory-50 hover:border-gold-400"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              className="relative aspect-[16/10] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={current.image_url}
                alt={current.alt_text || carName}
                fill
                sizes="100vw"
                className="bg-black object-contain"
              />
              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/80 text-ivory-50 hover:border-gold-400"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/80 text-ivory-50 hover:border-gold-400"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

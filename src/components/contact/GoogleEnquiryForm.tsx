"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, ExternalLink, Loader2, X } from "lucide-react";
import {
  GOOGLE_FORM_EMBED_URL,
  GOOGLE_FORM_URL,
} from "@/lib/whatsapp";

export const OPEN_BOOKING_MODAL_EVENT = "aasta:open-booking-modal";

export function triggerBookingFormModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_BOOKING_MODAL_EVENT));
  }
}

export function GoogleEnquiryForm() {
  const [modalOpen, setModalOpen] = useState(false);
  const [iframeLoading, setIframeLoading] = useState(true);

  useEffect(() => {
    const onOpen = () => {
      setIframeLoading(true);
      setModalOpen(true);
    };
    window.addEventListener(OPEN_BOOKING_MODAL_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_BOOKING_MODAL_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const handleOpenModal = () => {
    setIframeLoading(true);
    setModalOpen(true);
  };

  return (
    <>
      {/* Compact Premium Enquiry Card */}
      <div className="mx-auto max-w-lg rounded-2xl border border-[var(--border-gold)] bg-[var(--bg-card)] p-8 text-center shadow-card transition-all duration-300 hover:border-[#D9BB62] sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border-gold)] bg-[#D9BB62]/15 text-[var(--gold-accent)] shadow-[0_0_24px_rgba(217,187,98,0.18)]">
          <CalendarCheck className="h-7 w-7" />
        </div>

        <h3 className="mt-5 font-display text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
          Ready to Book Your Ride?
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Send us your rental enquiry and book your preferred car.
        </p>

        <div className="mt-7">
          <button
            type="button"
            onClick={handleOpenModal}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-7 py-4 text-sm font-semibold uppercase tracking-[0.16em] text-[#080808] shadow-gold transition-all duration-250 hover:-translate-y-0.5 hover:scale-[1.02] sm:w-auto"
          >
            <span>OPEN BOOKING FORM</span>
          </button>
        </div>

        <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[var(--gold-accent)]">
          Quick and Easy Booking Enquiry
        </p>
      </div>

      {/* Responsive Google Form Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setModalOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="AASTA Selfdrive Booking Enquiry Form"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-gold-500/40 bg-obsidian-900 shadow-card"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-gold-500/25 bg-obsidian-950 px-5 py-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D9BB62]">
                    SAASTA Selfdrive Car Rental Service
                  </p>
                  <h4 className="font-display text-xl font-semibold text-ivory-50">
                    Booking Enquiry Form
                  </h4>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={GOOGLE_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-medium text-ivory-200 transition hover:border-gold-500/50 hover:text-gold-300"
                  >
                    <span className="hidden sm:inline">Open in New Tab</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    aria-label="Close booking form"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-ivory-100 transition hover:border-gold-400 hover:text-gold-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body with Loading Indicator */}
              <div className="relative flex-1 overflow-y-auto bg-white">
                {iframeLoading && (
                  <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-obsidian-950/95 text-ivory-200">
                    <Loader2 className="h-8 w-8 animate-spin text-gold-400" />
                    <p className="text-xs uppercase tracking-[0.18em] text-gold-300">
                      Loading Booking Enquiry Form...
                    </p>
                  </div>
                )}

                <iframe
                  src={GOOGLE_FORM_EMBED_URL}
                  title="AASTA Selfdrive Booking Enquiry Google Form"
                  onLoad={() => setIframeLoading(false)}
                  className="h-[75vh] min-h-[520px] w-full border-0"
                >
                  Loading…
                </iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

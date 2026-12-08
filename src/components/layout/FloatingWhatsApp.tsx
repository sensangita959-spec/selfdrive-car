"use client";

import { MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export function FloatingWhatsApp({ whatsappNumber }: FloatingWhatsAppProps) {
  const href = buildGeneralWhatsAppUrl(
    whatsappNumber,
    "Hello SAASTA, I am interested in booking a self-drive car. Please share the available vehicles and rental prices."
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with SAASTA on WhatsApp (${whatsappNumber})`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#EFE09B]/40 bg-gold-gradient px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold transition-transform duration-200 hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

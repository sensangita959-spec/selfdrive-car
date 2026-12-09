"use client";

import { MessageCircle } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface FloatingWhatsAppProps {
  whatsappNumber: string;
}

export function FloatingWhatsApp({ whatsappNumber }: FloatingWhatsAppProps) {
  const href = buildGeneralWhatsAppUrl(whatsappNumber);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with SAASTA on WhatsApp (${whatsappNumber})`}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full border border-[#EFE09B]/45 bg-gold-gradient px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] shadow-gold transition-all duration-250 hover:-translate-y-1 hover:scale-[1.03] sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}

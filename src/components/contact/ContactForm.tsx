"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

interface ContactFormProps {
  whatsappNumber: string;
  showroomName: string;
  defaultSubject?: string;
  carId?: string;
}

interface FormErrors {
  customer_name?: string;
  phone?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm({
  whatsappNumber,
  showroomName,
  defaultSubject = "",
  carId,
}: ContactFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    subject: string;
    message: string;
    storedInDb: boolean;
  } | null>(null);

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (customerName.trim().length < 2) {
      next.customer_name = "Please enter your full name.";
    }
    if (phone.replace(/[^\d+]/g, "").length < 7) {
      next.phone = "Please enter a valid phone or WhatsApp number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Please enter a subject.";
    }
    if (message.trim().length < 10) {
      next.message = "Please include at least 10 characters in your message.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
          car_id: carId ?? null,
        }),
      });

      const payload = await res.json();
      if (!res.ok) {
        setServerError(payload.error || "Unable to submit your inquiry right now.");
        return;
      }

      setSubmittedData({
        name: customerName.trim(),
        subject: subject.trim(),
        message: message.trim(),
        storedInDb: Boolean(payload.storedInDb),
      });
      setCustomerName("");
      setPhone("");
      setEmail("");
      setSubject("");
      setMessage("");
      setErrors({});
    } catch {
      setServerError("Network error while sending inquiry. Please try WhatsApp directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedData) {
    const waInquiryUrl = buildGeneralWhatsAppUrl(
      whatsappNumber,
      `Hello ${showroomName}! My name is ${submittedData.name}.\n\nSubject: ${submittedData.subject}\n${submittedData.message}`
    );

    return (
      <div className="rounded-2xl border border-gold-500/35 bg-obsidian-850 p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/35 bg-emerald-500/10 text-emerald-300">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold text-ivory-50">
          Inquiry Received
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ivory-300/80">
          Thank you, {submittedData.name}.{" "}
          {submittedData.storedInDb
            ? "Your message has been logged with our showroom concierge team."
            : "Your inquiry is ready — please continue via WhatsApp below for instant concierge assistance (database is currently in demo mode)."}
        </p>

        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={waInquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold text-obsidian-950 shadow-gold transition hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" />
            Send via WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setSubmittedData(null)}
            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-ivory-100 transition hover:border-gold-500/50"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-white/10 bg-obsidian-850/90 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customer_name" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-ivory-300/80">
            Full Name *
          </label>
          <input
            id="customer_name"
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Alexander Vance"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
          />
          {errors.customer_name && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.customer_name}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-ivory-300/80">
            Phone / WhatsApp *
          </label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 (555) 234-5678"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-ivory-300/80">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alexander@example.com"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="subject" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-ivory-300/80">
            Subject *
          </label>
          <input
            id="subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Private Viewing Request"
            className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-medium uppercase tracking-[0.15em] text-ivory-300/80">
          Message *
        </label>
        <textarea
          id="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share the vehicle you are interested in or your preferred appointment date..."
          className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 placeholder:text-ivory-300/35 focus:border-gold-500 focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
        )}
      </div>

      {serverError && (
        <div className="rounded-xl border border-rose-500/35 bg-rose-950/50 px-4 py-3 text-xs text-rose-200">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-gradient px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Submitting Inquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}

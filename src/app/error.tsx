"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-obsidian-900 px-4 py-24">
      <div className="max-w-md rounded-2xl border border-rose-500/30 bg-obsidian-850 p-8 text-center">
        <h2 className="font-display text-3xl font-semibold text-ivory-50">
          Something Went Wrong
        </h2>
        <p className="mt-2 text-sm text-ivory-300/75">
          We encountered an unexpected error while loading this showroom page.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-2.5 text-sm font-semibold text-obsidian-950"
          >
            <RotateCcw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="rounded-xl border border-white/15 px-5 py-2.5 text-sm font-medium text-ivory-100"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}

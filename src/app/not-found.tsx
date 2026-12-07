import Link from "next/link";
import { ArrowLeft, CarFront } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-obsidian-900 px-4 py-24">
      <div className="max-w-lg rounded-2xl border border-gold-500/25 bg-obsidian-850 p-10 text-center shadow-card">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold-500/35 bg-gold-500/10 text-gold-300">
          <CarFront className="h-7 w-7" />
        </div>
        <p className="mt-5 text-xs font-semibold uppercase tracking-[0.26em] text-gold-400">
          Error 404
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-ivory-50">
          Vehicle or Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ivory-300/75">
          The page you requested may have been moved, or this automobile may no longer be listed in our public gallery.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-ivory-50 hover:border-gold-500/50"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
          <Link
            href="/cars"
            className="inline-flex items-center justify-center rounded-xl bg-gold-gradient px-6 py-3 text-sm font-semibold text-obsidian-950 shadow-gold"
          >
            Browse Available Cars
          </Link>
        </div>
      </div>
    </div>
  );
}

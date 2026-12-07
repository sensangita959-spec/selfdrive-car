import { Info } from "lucide-react";

interface DemoModeBannerProps {
  visible: boolean;
}

export function DemoModeBanner({ visible }: DemoModeBannerProps) {
  if (!visible) return null;

  return (
    <div className="border-b border-gold-500/25 bg-obsidian-950/95 px-4 py-2 text-center text-xs text-ivory-200/85">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-2">
        <Info className="h-3.5 w-3.5 text-gold-400" />
        <span>
          <strong className="font-semibold text-gold-300">Demo Inventory Mode:</strong>{" "}
          Showing sample showcase vehicles. Connect your Supabase credentials in{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-gold-200">
            .env.local
          </code>{" "}
          to enable live database inventory, authentication, and image uploads.
        </span>
      </div>
    </div>
  );
}

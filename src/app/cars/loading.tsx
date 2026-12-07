export default function CarsLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="space-y-8 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-obsidian-800" />
        <div className="h-32 rounded-2xl border border-white/10 bg-obsidian-850" />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="h-[430px] rounded-2xl border border-white/10 bg-obsidian-850"
            />
          ))}
        </div>
      </div>
    </div>
  );
}

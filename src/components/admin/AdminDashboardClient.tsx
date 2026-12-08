"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CarFront,
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageCircle,
  Pencil,
  PlusCircle,
  Save,
  Search,
  Settings,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type {
  AdminProfile,
  Car,
  CarStatus,
  ContactInquiry,
  WebsiteSettings,
} from "@/types/database";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { SHOWROOM_MEDIA_BUCKET } from "@/lib/supabase/config";
import { AvailabilityBadge } from "@/components/cars/AvailabilityBadge";
import { CarEditor } from "./CarEditor";
import { buildGeneralWhatsAppUrl, formatCurrency } from "@/lib/whatsapp";

interface AdminDashboardClientProps {
  profile: AdminProfile;
  initialCars: Car[];
  initialSettings: WebsiteSettings;
  initialInquiries: ContactInquiry[];
}

type AdminTab = "overview" | "cars" | "add-car" | "settings" | "inquiries";

export function AdminDashboardClient({
  profile,
  initialCars,
  initialSettings,
  initialInquiries,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [cars, setCars] = useState<Car[]>(initialCars);
  const [editingCar, setEditingCar] = useState<Car | null>(null);
  const [carSearch, setCarSearch] = useState("");
  const [carStatusFilter, setCarStatusFilter] = useState<string>("ALL");
  const [busyCarId, setBusyCarId] = useState<string | null>(null);

  const [settings, setSettings] = useState<WebsiteSettings>(initialSettings);
  const [savingSettings, setSavingSettings] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [settingsToast, setSettingsToast] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<ContactInquiry[]>(initialInquiries);
  const [actionError, setActionError] = useState<string | null>(null);

  const stats = useMemo(() => {
    const total = cars.length;
    const available = cars.filter((c) => c.status === "AVAILABLE").length;
    const notAvailable = cars.filter((c) => c.status === "NOT AVAILABLE").length;
    const sold = cars.filter((c) => c.status === "SOLD").length;
    const newInquiries = inquiries.filter((i) => i.status === "NEW").length;
    return { total, available, notAvailable, sold, newInquiries };
  }, [cars, inquiries]);

  const filteredCars = useMemo(() => {
    const q = carSearch.trim().toLowerCase();
    return cars.filter((c) => {
      if (carStatusFilter !== "ALL" && c.status !== carStatusFilter) return false;
      if (q) {
        const hay = `${c.name} ${c.brand} ${c.model} ${c.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [cars, carSearch, carStatusFilter]);

  const refreshAllData = async () => {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const [{ data: carsData }, { data: settingsData }, { data: inqData }] =
      await Promise.all([
        supabase
          .from("cars")
          .select("*, car_images(*)")
          .order("created_at", { ascending: false }),
        supabase.from("website_settings").select("*").eq("id", 1).maybeSingle(),
        supabase
          .from("contact_inquiries")
          .select("*")
          .order("created_at", { ascending: false }),
      ]);

    if (carsData) setCars(carsData as Car[]);
    if (settingsData) setSettings(settingsData as WebsiteSettings);
    if (inqData) setInquiries(inqData as ContactInquiry[]);
    router.refresh();
  };

  const handleSignOut = async () => {
    const supabase = createBrowserSupabaseClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const handleStatusChange = async (carId: string, nextStatus: CarStatus) => {
    setActionError(null);
    setBusyCarId(carId);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const { error } = await supabase
      .from("cars")
      .update({ status: nextStatus })
      .eq("id", carId);

    setBusyCarId(null);
    if (error) {
      setActionError(error.message);
      return;
    }
    setCars((prev) =>
      prev.map((c) => (c.id === carId ? { ...c, status: nextStatus } : c))
    );
    router.refresh();
  };

  const handleToggleFeatured = async (car: Car) => {
    setActionError(null);
    setBusyCarId(car.id);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const next = !car.is_featured;
    const { error } = await supabase
      .from("cars")
      .update({ is_featured: next })
      .eq("id", car.id);

    setBusyCarId(null);
    if (error) {
      setActionError(error.message);
      return;
    }
    setCars((prev) =>
      prev.map((c) => (c.id === car.id ? { ...c, is_featured: next } : c))
    );
    router.refresh();
  };

  const handleToggleVisibility = async (car: Car) => {
    setActionError(null);
    setBusyCarId(car.id);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const next = !car.is_visible;
    const { error } = await supabase
      .from("cars")
      .update({ is_visible: next })
      .eq("id", car.id);

    setBusyCarId(null);
    if (error) {
      setActionError(error.message);
      return;
    }
    setCars((prev) =>
      prev.map((c) => (c.id === car.id ? { ...c, is_visible: next } : c))
    );
    router.refresh();
  };

  const handleDeleteCar = async (car: Car) => {
    if (
      !window.confirm(
        `Delete "${car.name}" (${car.year}) permanently? This also removes its gallery photos.`
      )
    ) {
      return;
    }

    setActionError(null);
    setBusyCarId(car.id);
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const storagePaths = (car.car_images ?? [])
      .map((img) => img.storage_path)
      .filter((p): p is string => Boolean(p));

    if (storagePaths.length > 0) {
      await supabase.storage.from(SHOWROOM_MEDIA_BUCKET).remove(storagePaths);
    }

    const { error } = await supabase.from("cars").delete().eq("id", car.id);
    setBusyCarId(null);

    if (error) {
      setActionError(error.message);
      return;
    }
    setCars((prev) => prev.filter((c) => c.id !== car.id));
    router.refresh();
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    setUploadingLogo(true);
    setActionError(null);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() || "png";
      const filePath = `logos/showroom-logo-${Date.now()}.${ext}`;
      const { error: uploadErr } = await supabase.storage
        .from(SHOWROOM_MEDIA_BUCKET)
        .upload(filePath, file, { upsert: true });

      if (uploadErr) throw uploadErr;

      const { data } = supabase.storage
        .from(SHOWROOM_MEDIA_BUCKET)
        .getPublicUrl(filePath);

      setSettings((prev) => ({ ...prev, logo_url: data.publicUrl }));
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Logo upload failed.");
    } finally {
      setUploadingLogo(false);
      e.target.value = "";
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsToast(null);
    setActionError(null);

    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;

    const { error } = await supabase
      .from("website_settings")
      .upsert({
        id: 1,
        showroom_name: settings.showroom_name.trim(),
        logo_url: settings.logo_url.trim(),
        whatsapp_number: settings.whatsapp_number.trim(),
        phone_number: settings.phone_number.trim(),
        email: settings.email.trim(),
        address: settings.address.trim(),
        google_maps_url: settings.google_maps_url.trim(),
        facebook_url: settings.facebook_url.trim(),
        instagram_url: settings.instagram_url.trim(),
        youtube_url: settings.youtube_url.trim(),
        opening_hours: settings.opening_hours.trim(),
        homepage_headline: settings.homepage_headline.trim(),
        homepage_description: settings.homepage_description.trim(),
        about_content: settings.about_content.trim(),
      });

    setSavingSettings(false);
    if (error) {
      setActionError(error.message);
      return;
    }
    setSettingsToast("Website settings saved and published.");
    router.refresh();
  };

  const handleUpdateInquiryStatus = async (
    id: string,
    status: ContactInquiry["status"]
  ) => {
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("contact_inquiries")
      .update({ status })
      .eq("id", id);

    if (!error) {
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!window.confirm("Delete this customer inquiry?")) return;
    const supabase = createBrowserSupabaseClient();
    if (!supabase) return;
    const { error } = await supabase.from("contact_inquiries").delete().eq("id", id);
    if (!error) {
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
    }
  };

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "cars", label: "Manage Cars", icon: CarFront, badge: stats.total },
    { id: "add-car", label: "Add New Car", icon: PlusCircle },
    { id: "settings", label: "Website Settings", icon: Settings },
    { id: "inquiries", label: "Inquiries", icon: Inbox, badge: stats.newInquiries || undefined },
  ];

  const selectTab = (tab: AdminTab) => {
    setEditingCar(null);
    setActiveTab(tab);
    setMobileMenuOpen(false);
    setSettingsToast(null);
    setActionError(null);
  };

  return (
    <div className="flex min-h-screen bg-obsidian-950 text-ivory-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-72 shrink-0 flex-col border-r border-white/10 bg-obsidian-900 lg:flex">
        <div className="border-b border-white/10 p-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-400">
            Admin Control Center
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold tracking-wider text-ivory-50">
            {settings.showroom_name}
          </h1>
          <p className="mt-2 truncate text-xs text-ivory-300/65">{profile.email}</p>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id && !editingCar;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                  active
                    ? "border border-gold-500/40 bg-gold-500/15 text-gold-300"
                    : "text-ivory-200/75 hover:bg-white/[0.04] hover:text-ivory-50"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge !== undefined && (
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-4">
          <Link
            href="/"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-100 hover:border-gold-500/50"
          >
            <ExternalLink className="h-3.5 w-3.5 text-gold-400" />
            View Live Showroom
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/30 bg-rose-950/30 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-rose-200 hover:bg-rose-950/60"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex items-center justify-between border-b border-white/10 bg-obsidian-900 px-4 py-4 lg:hidden">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-400">
              Admin Dashboard
            </p>
            <p className="font-display text-lg font-semibold">{settings.showroom_name}</p>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="rounded-xl border border-white/15 p-2 text-ivory-100"
            aria-label="Toggle admin menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </header>

        {mobileMenuOpen && (
          <div className="border-b border-white/10 bg-obsidian-900 p-4 lg:hidden">
            <div className="space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectTab(item.id)}
                    className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium ${
                      activeTab === item.id
                        ? "bg-gold-500/15 text-gold-300"
                        : "text-ivory-200"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </span>
                    {item.badge !== undefined && <span>{item.badge}</span>}
                  </button>
                );
              })}
              <div className="flex gap-2 pt-3">
                <Link
                  href="/"
                  className="flex-1 rounded-xl border border-white/15 py-2.5 text-center text-xs font-semibold"
                >
                  Live Site
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="flex-1 rounded-xl border border-rose-500/35 bg-rose-950/40 py-2.5 text-xs font-semibold text-rose-200"
                >
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-8 lg:p-10">
          {actionError && (
            <div className="mb-6 rounded-xl border border-rose-500/35 bg-rose-950/50 px-4 py-3 text-xs text-rose-200">
              {actionError}
            </div>
          )}

          {/* Editing Car View */}
          {editingCar ? (
            <div className="rounded-2xl border border-white/10 bg-obsidian-900 p-6 sm:p-8">
              <CarEditor
                initialCar={editingCar}
                onCancel={() => setEditingCar(null)}
                onSaved={async () => {
                  setEditingCar(null);
                  await refreshAllData();
                  setActiveTab("cars");
                }}
              />
            </div>
          ) : activeTab === "add-car" ? (
            <div className="rounded-2xl border border-white/10 bg-obsidian-900 p-6 sm:p-8">
              <CarEditor
                onCancel={() => selectTab("cars")}
                onSaved={async () => {
                  await refreshAllData();
                  setActiveTab("cars");
                }}
              />
            </div>
          ) : activeTab === "overview" ? (
            <div className="space-y-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-ivory-50">
                    Showroom Overview
                  </h2>
                  <p className="mt-1 text-sm text-ivory-300/70">
                    Real-time inventory status, featured vehicles, and customer inquiries.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectTab("add-car")}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add New Car
                </button>
              </div>

              {/* Metrics */}
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                <div className="rounded-2xl border border-white/10 bg-obsidian-900 p-6">
                  <div className="text-xs uppercase tracking-[0.16em] text-ivory-300/65">
                    Total Cars
                  </div>
                  <div className="mt-2 font-display text-4xl font-semibold text-ivory-50">
                    {stats.total}
                  </div>
                </div>
                <div className="rounded-2xl border border-emerald-500/25 bg-obsidian-900 p-6">
                  <div className="text-xs uppercase tracking-[0.16em] text-emerald-300/80">
                    Available
                  </div>
                  <div className="mt-2 font-display text-4xl font-semibold text-emerald-300">
                    {stats.available}
                  </div>
                </div>
                <div className="rounded-2xl border border-amber-500/25 bg-obsidian-900 p-6">
                  <div className="text-xs uppercase tracking-[0.16em] text-amber-300/80">
                    Not Available
                  </div>
                  <div className="mt-2 font-display text-4xl font-semibold text-amber-300">
                    {stats.notAvailable}
                  </div>
                </div>
                <div className="rounded-2xl border border-rose-500/25 bg-obsidian-900 p-6">
                  <div className="text-xs uppercase tracking-[0.16em] text-rose-300/80">
                    Sold
                  </div>
                  <div className="mt-2 font-display text-4xl font-semibold text-rose-300">
                    {stats.sold}
                  </div>
                </div>
                <div className="rounded-2xl border border-gold-500/25 bg-obsidian-900 p-6">
                  <div className="text-xs uppercase tracking-[0.16em] text-gold-300/85">
                    New Inquiries
                  </div>
                  <div className="mt-2 font-display text-4xl font-semibold text-gold-300">
                    {stats.newInquiries}
                  </div>
                </div>
              </div>

              {/* Recently Added Vehicles */}
              <div className="rounded-2xl border border-white/10 bg-obsidian-900 p-6">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="font-display text-2xl font-semibold text-ivory-50">
                    Recently Added Vehicles
                  </h3>
                  <button
                    type="button"
                    onClick={() => selectTab("cars")}
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400 hover:text-gold-300"
                  >
                    Manage All →
                  </button>
                </div>

                {cars.length === 0 ? (
                  <p className="py-8 text-center text-sm text-ivory-300/70">
                    No vehicles in the database yet. Click &ldquo;Add New Car&rdquo; to publish your first automobile.
                  </p>
                ) : (
                  <div className="divide-y divide-white/10">
                    {cars.slice(0, 5).map((car) => {
                      const cover =
                        car.car_images?.find((i) => i.is_cover)?.image_url ||
                        car.car_images?.[0]?.image_url ||
                        "/images/Nexon/Sunlit White Tata Nexon Front View.png";
                      return (
                        <div
                          key={car.id}
                          className="flex flex-wrap items-center justify-between gap-4 py-4"
                        >
                          <div className="flex items-center gap-4">
                            <div className="relative h-14 w-22 overflow-hidden rounded-lg border border-white/10 bg-black sm:w-24">
                              <Image
                                src={cover}
                                alt={car.name}
                                fill
                                unoptimized
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-medium text-ivory-50">
                                {car.year ? `${car.year} ` : ""}{car.name}
                              </div>
                              <div className="text-xs text-ivory-300/65">
                                {car.brand} • {car.model}
                                {car.price != null ? (
                                  <>
                                    {" "}•{" "}
                                    <span className="text-gold-300">
                                      {formatCurrency(car.price, car.currency)}
                                    </span>
                                  </>
                                ) : null}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-3">
                            <AvailabilityBadge status={car.status} />
                            <button
                              type="button"
                              onClick={() => setEditingCar(car)}
                              className="rounded-lg border border-white/15 px-3 py-1.5 text-xs text-ivory-200 hover:border-gold-500/50"
                            >
                              Edit
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ) : activeTab === "cars" ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-ivory-50">
                    Manage Vehicles ({cars.length})
                  </h2>
                  <p className="mt-1 text-sm text-ivory-300/70">
                    Update availability, feature vehicles on the homepage, edit photography, or remove listings.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => selectTab("add-car")}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold"
                >
                  <PlusCircle className="h-4 w-4" />
                  Add New Car
                </button>
              </div>

              {/* Filter Bar */}
              <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-obsidian-900 p-4 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gold-400" />
                  <input
                    type="text"
                    value={carSearch}
                    onChange={(e) => setCarSearch(e.target.value)}
                    placeholder="Search inventory..."
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 py-2.5 pl-10 pr-4 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>
                <select
                  value={carStatusFilter}
                  onChange={(e) => setCarStatusFilter(e.target.value)}
                  className="rounded-xl border border-white/10 bg-obsidian-950 px-4 py-2.5 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                >
                  <option value="ALL">All Statuses</option>
                  <option value="AVAILABLE">Available</option>
                  <option value="NOT AVAILABLE">Not Available</option>
                  <option value="SOLD">Sold</option>
                </select>
              </div>

              {/* Cars List */}
              <div className="space-y-4">
                {filteredCars.map((car) => {
                  const cover =
                    car.car_images?.find((i) => i.is_cover)?.image_url ||
                    car.car_images?.[0]?.image_url ||
                    "/images/Nexon/Sunlit White Tata Nexon Front View.png";
                  const busy = busyCarId === car.id;

                  return (
                    <div
                      key={car.id}
                      className="flex flex-col justify-between gap-5 rounded-2xl border border-white/10 bg-obsidian-900 p-5 lg:flex-row lg:items-center"
                    >
                      <div className="flex items-center gap-4">
                        <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black">
                          <Image
                            src={cover}
                            alt={car.name}
                            fill
                            unoptimized
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
                              {car.brand} • {car.year}
                            </span>
                            {!car.is_visible && (
                              <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] uppercase text-ivory-300">
                                Hidden
                              </span>
                            )}
                          </div>
                          <h3 className="mt-1 font-display text-xl font-semibold text-ivory-50">
                            {car.name}
                          </h3>
                          <p className="text-xs text-ivory-300/70">
                            {car.model}
                            {car.price != null ? ` • ${formatCurrency(car.price, car.currency)}` : ""}
                            {" • "}
                            {car.car_images?.length ?? 0} photos
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <select
                          aria-label={`Availability for ${car.name}`}
                          disabled={busy}
                          value={car.status}
                          onChange={(e) =>
                            handleStatusChange(car.id, e.target.value as CarStatus)
                          }
                          className="rounded-xl border border-white/15 bg-obsidian-950 px-3 py-2 text-xs font-semibold text-ivory-50 focus:border-gold-500 focus:outline-none"
                        >
                          <option value="AVAILABLE">AVAILABLE</option>
                          <option value="NOT AVAILABLE">NOT AVAILABLE</option>
                          <option value="SOLD">SOLD</option>
                        </select>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleToggleFeatured(car)}
                          title={
                            car.is_featured
                              ? "Unfeature from homepage"
                              : "Feature on homepage"
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                            car.is_featured
                              ? "border-gold-400/50 bg-gold-500/15 text-gold-300"
                              : "border-white/15 bg-obsidian-950 text-ivory-300/70 hover:text-ivory-50"
                          }`}
                        >
                          <Star
                            className={`h-3.5 w-3.5 ${
                              car.is_featured ? "fill-gold-400" : ""
                            }`}
                          />
                          Featured
                        </button>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleToggleVisibility(car)}
                          title={
                            car.is_visible
                              ? "Hide from public website"
                              : "Show on public website"
                          }
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-obsidian-950 px-3 py-2 text-xs font-medium text-ivory-200 hover:border-gold-500/50"
                        >
                          {car.is_visible ? (
                            <>
                              <Eye className="h-3.5 w-3.5 text-emerald-400" />
                              Visible
                            </>
                          ) : (
                            <>
                              <EyeOff className="h-3.5 w-3.5 text-ivory-300/50" />
                              Hidden
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => setEditingCar(car)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-medium text-ivory-100 hover:border-gold-500/50"
                        >
                          <Pencil className="h-3.5 w-3.5 text-gold-400" />
                          Edit
                        </button>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => handleDeleteCar(car)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-950/30 px-3 py-2 text-xs font-medium text-rose-300 hover:bg-rose-950/60"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Delete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : activeTab === "settings" ? (
            <form
              onSubmit={handleSaveSettings}
              className="space-y-8 rounded-2xl border border-white/10 bg-obsidian-900 p-6 sm:p-8"
            >
              <div className="border-b border-white/10 pb-5">
                <h2 className="font-display text-3xl font-semibold text-ivory-50">
                  Website & Showroom Settings
                </h2>
                <p className="mt-1 text-sm text-ivory-300/70">
                  Changes saved here update the live public website immediately.
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Showroom Name
                  </label>
                  <input
                    required
                    value={settings.showroom_name}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, showroom_name: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Website Logo URL or Upload
                  </label>
                  <div className="flex gap-2">
                    <input
                      value={settings.logo_url}
                      onChange={(e) =>
                        setSettings((s) => ({ ...s, logo_url: e.target.value }))
                      }
                      placeholder="Leave blank for default luxury crest"
                      className="flex-1 rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-gold-500/40 bg-gold-500/10 px-4 py-3 text-xs font-semibold text-gold-300 hover:bg-gold-500/20">
                      {uploadingLogo ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Upload className="h-4 w-4" />
                      )}
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    WhatsApp Number (with country code)
                  </label>
                  <input
                    required
                    value={settings.whatsapp_number}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, whatsapp_number: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Phone Number
                  </label>
                  <input
                    required
                    value={settings.phone_number}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, phone_number: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={settings.email}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, email: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Opening Hours
                  </label>
                  <input
                    required
                    value={settings.opening_hours}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, opening_hours: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Showroom Address
                  </label>
                  <input
                    required
                    value={settings.address}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, address: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Google Maps Location URL
                  </label>
                  <input
                    type="url"
                    value={settings.google_maps_url}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, google_maps_url: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Facebook URL
                  </label>
                  <input
                    type="url"
                    value={settings.facebook_url}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, facebook_url: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={settings.instagram_url}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, instagram_url: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    YouTube URL
                  </label>
                  <input
                    type="url"
                    value={settings.youtube_url}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, youtube_url: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Homepage Headline
                  </label>
                  <input
                    required
                    value={settings.homepage_headline}
                    onChange={(e) =>
                      setSettings((s) => ({
                        ...s,
                        homepage_headline: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    Homepage Description
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={settings.homepage_description}
                    onChange={(e) =>
                      setSettings((s) => ({
                        ...s,
                        homepage_description: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.14em] text-ivory-300/80">
                    About Us Content
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={settings.about_content}
                    onChange={(e) =>
                      setSettings((s) => ({ ...s, about_content: e.target.value }))
                    }
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950 px-4 py-3 text-sm text-ivory-50 focus:border-gold-500 focus:outline-none"
                  />
                </div>
              </div>

              {settingsToast && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-950/50 px-4 py-3 text-xs text-emerald-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  <span>{settingsToast}</span>
                </div>
              )}

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-gradient px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian-950 shadow-gold disabled:opacity-60"
                >
                  {savingSettings ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Saving Settings...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      Save Website Settings
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Customer Inquiries Tab */
            <div className="space-y-6">
              <div>
                <h2 className="font-display text-3xl font-semibold text-ivory-50">
                  Customer Inquiries ({inquiries.length})
                </h2>
                <p className="mt-1 text-sm text-ivory-300/70">
                  Review database inquiries stored in Supabase. Note: Submissions made via the homepage Google Form are recorded directly in your connected Google Sheet.
                </p>
              </div>

              {inquiries.length === 0 ? (
                <div className="rounded-2xl border border-white/10 bg-obsidian-900 p-12 text-center text-sm text-ivory-300/70">
                  No customer inquiries received yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {inquiries.map((inq) => {
                    const replyWa = buildGeneralWhatsAppUrl(
                      inq.phone,
                      `Hello ${inq.customer_name}, thank you for contacting ${settings.showroom_name} regarding "${inq.subject}".`
                    );
                    return (
                      <div
                        key={inq.id}
                        className="rounded-2xl border border-white/10 bg-obsidian-900 p-6"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2.5">
                              <h3 className="font-display text-xl font-semibold text-ivory-50">
                                {inq.customer_name}
                              </h3>
                              <span className="rounded-full border border-gold-500/35 bg-gold-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                                {inq.status}
                              </span>
                            </div>
                            <p className="mt-1 text-xs text-ivory-300/70">
                              {inq.email} • {inq.phone} •{" "}
                              {new Date(inq.created_at).toLocaleString()}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                handleUpdateInquiryStatus(
                                  inq.id,
                                  e.target.value as ContactInquiry["status"]
                                )
                              }
                              className="rounded-xl border border-white/15 bg-obsidian-950 px-3 py-1.5 text-xs text-ivory-50"
                            >
                              <option value="NEW">NEW</option>
                              <option value="READ">READ</option>
                              <option value="REPLIED">REPLIED</option>
                              <option value="ARCHIVED">ARCHIVED</option>
                            </select>
                            <a
                              href={replyWa}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-gradient px-3.5 py-1.5 text-xs font-semibold text-obsidian-950"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              WhatsApp Reply
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="rounded-xl border border-rose-500/30 p-1.5 text-rose-300 hover:bg-rose-950/50"
                              aria-label="Delete inquiry"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        <div className="mt-4 rounded-xl border border-white/[0.06] bg-obsidian-950/70 p-4">
                          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-400">
                            {inq.subject}
                          </div>
                          <p className="mt-2 whitespace-pre-line text-sm text-ivory-200/85">
                            {inq.message}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

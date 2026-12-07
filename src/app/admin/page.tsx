import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { DEFAULT_WEBSITE_SETTINGS } from "@/lib/demo-data";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";
import type {
  AdminProfile,
  Car,
  ContactInquiry,
  WebsiteSettings,
} from "@/types/database";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect("/admin/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: profile } = await supabase
    .from("admin_profiles")
    .select("*")
    .eq("id", user.id)
    .maybeSingle();

  if (
    !profile ||
    !profile.is_active ||
    !["admin", "super_admin"].includes(profile.role)
  ) {
    redirect("/admin/login?error=unauthorized");
  }

  const [{ data: cars }, { data: settings }, { data: inquiries }] =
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

  return (
    <AdminDashboardClient
      profile={profile as AdminProfile}
      initialCars={(cars ?? []) as Car[]}
      initialSettings={(settings as WebsiteSettings) || DEFAULT_WEBSITE_SETTINGS}
      initialInquiries={(inquiries ?? []) as ContactInquiry[]}
    />
  );
}

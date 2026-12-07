import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { DEFAULT_WEBSITE_SETTINGS, DEMO_CARS } from "@/lib/demo-data";
import type { Car, DataSourceResult, WebsiteSettings } from "@/types/database";

function sortCarImages(car: Car): Car {
  const images = [...(car.car_images ?? [])].sort((a, b) => {
    if (a.is_cover && !b.is_cover) return -1;
    if (!a.is_cover && b.is_cover) return 1;
    return a.sort_order - b.sort_order;
  });
  return { ...car, car_images: images };
}

export async function getWebsiteSettings(): Promise<DataSourceResult<WebsiteSettings>> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    return {
      data: DEFAULT_WEBSITE_SETTINGS,
      isDemo: true,
      supabaseConfigured: false,
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return { data: DEFAULT_WEBSITE_SETTINGS, isDemo: true, supabaseConfigured: false };
    }

    const { data, error } = await supabase
      .from("website_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) {
      return {
        data: DEFAULT_WEBSITE_SETTINGS,
        isDemo: false,
        supabaseConfigured: true,
        error: error?.message,
      };
    }

    return {
      data: data as WebsiteSettings,
      isDemo: false,
      supabaseConfigured: true,
    };
  } catch (err) {
    return {
      data: DEFAULT_WEBSITE_SETTINGS,
      isDemo: false,
      supabaseConfigured: true,
      error: err instanceof Error ? err.message : "Failed to load settings",
    };
  }
}

export async function getPublicCars(): Promise<DataSourceResult<Car[]>> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    return {
      data: DEMO_CARS.filter((c) => c.is_visible).map(sortCarImages),
      isDemo: true,
      supabaseConfigured: false,
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        data: DEMO_CARS.filter((c) => c.is_visible).map(sortCarImages),
        isDemo: true,
        supabaseConfigured: false,
      };
    }

    const { data, error } = await supabase
      .from("cars")
      .select("*, car_images(*)")
      .eq("is_visible", true)
      .order("created_at", { ascending: false });

    if (error) {
      return {
        data: [],
        isDemo: false,
        supabaseConfigured: true,
        error: error.message,
      };
    }

    return {
      data: ((data ?? []) as Car[]).map(sortCarImages),
      isDemo: false,
      supabaseConfigured: true,
    };
  } catch (err) {
    return {
      data: [],
      isDemo: false,
      supabaseConfigured: true,
      error: err instanceof Error ? err.message : "Failed to load cars",
    };
  }
}

export async function getPublicCarBySlugOrId(
  slugOrId: string
): Promise<DataSourceResult<Car | null>> {
  const configured = isSupabaseConfigured();
  if (!configured) {
    const found = DEMO_CARS.find(
      (c) => (c.slug === slugOrId || c.id === slugOrId) && c.is_visible
    );
    return {
      data: found ? sortCarImages(found) : null,
      isDemo: true,
      supabaseConfigured: false,
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return { data: null, isDemo: true, supabaseConfigured: false };
    }

    // Try slug match first, then UUID id match
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        slugOrId
      );

    let query = supabase
      .from("cars")
      .select("*, car_images(*)")
      .eq("is_visible", true);

    query = isUuid ? query.eq("id", slugOrId) : query.eq("slug", slugOrId);

    const { data, error } = await query.maybeSingle();

    if (error) {
      return {
        data: null,
        isDemo: false,
        supabaseConfigured: true,
        error: error.message,
      };
    }

    return {
      data: data ? sortCarImages(data as Car) : null,
      isDemo: false,
      supabaseConfigured: true,
    };
  } catch (err) {
    return {
      data: null,
      isDemo: false,
      supabaseConfigured: true,
      error: err instanceof Error ? err.message : "Failed to load vehicle",
    };
  }
}

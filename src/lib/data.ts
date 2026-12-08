import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  DEFAULT_WEBSITE_SETTINGS,
  SHOWROOM_CAR_DEFINITIONS,
} from "@/lib/demo-data";
import { discoverCarImages } from "@/lib/local-images";
import type { Car, DataSourceResult, WebsiteSettings } from "@/types/database";

function sortCarImages(car: Car): Car {
  const images = [...(car.car_images ?? [])].sort((a, b) => {
    if (a.is_cover && !b.is_cover) return -1;
    if (!a.is_cover && b.is_cover) return 1;
    return a.sort_order - b.sort_order;
  });
  return { ...car, car_images: images };
}

export function getLocalShowroomCars(): Car[] {
  return SHOWROOM_CAR_DEFINITIONS.filter((def) => def.is_visible).map((def) => {
    const car_images = discoverCarImages(
      def.id,
      `${def.name} ${def.model}`,
      def.folderName,
      def.preferredCoverFile
    );

    return {
      id: def.id,
      slug: def.slug,
      brand: def.brand,
      name: def.name,
      model: def.model,
      year: null,
      price: null,
      currency: "INR",
      fuel_type: null,
      transmission: null,
      mileage: null,
      mileage_unit: "km",
      engine_capacity: null,
      seating_capacity: null,
      exterior_details: def.exterior_details ?? null,
      interior_details: def.interior_details ?? null,
      description: def.description,
      status: def.status,
      is_featured: def.is_featured,
      is_visible: def.is_visible,
      created_at: def.created_at,
      updated_at: def.created_at,
      car_images,
    };
  });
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
      data: getLocalShowroomCars().map(sortCarImages),
      isDemo: true,
      supabaseConfigured: false,
    };
  }

  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        data: getLocalShowroomCars().map(sortCarImages),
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
        data: getLocalShowroomCars().map(sortCarImages),
        isDemo: true,
        supabaseConfigured: true,
        error: error.message,
      };
    }

    const rows = (data ?? []) as Car[];
    if (rows.length === 0) {
      return {
        data: getLocalShowroomCars().map(sortCarImages),
        isDemo: true,
        supabaseConfigured: true,
      };
    }

    return {
      data: rows.map(sortCarImages),
      isDemo: false,
      supabaseConfigured: true,
    };
  } catch (err) {
    return {
      data: getLocalShowroomCars().map(sortCarImages),
      isDemo: true,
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
    const found = getLocalShowroomCars().find(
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

    if (error || !data) {
      const localMatch = getLocalShowroomCars().find(
        (c) => c.slug === slugOrId || c.id === slugOrId
      );
      return {
        data: localMatch ? sortCarImages(localMatch) : null,
        isDemo: Boolean(localMatch),
        supabaseConfigured: true,
        error: error?.message,
      };
    }

    return {
      data: sortCarImages(data as Car),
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

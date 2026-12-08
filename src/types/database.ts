export type CarStatus = "AVAILABLE" | "NOT AVAILABLE" | "SOLD";

export interface CarImage {
  id: string;
  car_id: string;
  image_url: string;
  storage_path: string | null;
  alt_text: string;
  is_cover: boolean;
  sort_order: number;
  created_at: string;
}

export interface Car {
  id: string;
  slug: string;
  brand: string;
  name: string;
  model: string;
  year?: number | null;
  price?: number | null;
  currency: string;
  fuel_type?: string | null;
  transmission?: string | null;
  mileage?: number | null;
  mileage_unit: string;
  engine_capacity?: string | null;
  seating_capacity?: number | null;
  exterior_details?: string | null;
  interior_details?: string | null;
  description: string;
  status: CarStatus;
  is_featured: boolean;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
  car_images?: CarImage[];
}

export interface WebsiteSettings {
  id: number;
  showroom_name: string;
  logo_url: string;
  whatsapp_number: string;
  phone_number: string;
  email: string;
  address: string;
  google_maps_url: string;
  facebook_url: string;
  instagram_url: string;
  youtube_url: string;
  opening_hours: string;
  homepage_headline: string;
  homepage_description: string;
  about_content: string;
  updated_at: string;
}

export interface AdminProfile {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "super_admin";
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactInquiry {
  id: string;
  customer_name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: "NEW" | "READ" | "REPLIED" | "ARCHIVED";
  car_id: string | null;
  created_at: string;
}

export interface DataSourceResult<T> {
  data: T;
  isDemo: boolean;
  supabaseConfigured: boolean;
  error?: string;
}

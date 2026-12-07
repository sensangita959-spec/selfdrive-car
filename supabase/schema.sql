-- ============================================================================
-- AURELIA MOTORS — Complete Supabase Database Schema, Constraints & RLS
-- Run this script in your Supabase Project -> SQL Editor
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Updated-at trigger helper
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 2. Admin Profiles Table (Authorization Source of Truth)
create table if not exists public.admin_profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  full_name text not null default 'Showroom Administrator',
  role text not null default 'admin' check (role in ('admin', 'super_admin')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists set_admin_profiles_updated_at on public.admin_profiles;
create trigger set_admin_profiles_updated_at
  before update on public.admin_profiles
  for each row execute function public.handle_updated_at();

-- Helper function to check active admin authorization inside RLS policies
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_profiles
    where id = auth.uid()
      and is_active = true
      and role in ('admin', 'super_admin')
  );
$$;

-- 3. Cars Table
create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  brand text not null,
  name text not null,
  model text not null,
  year integer not null check (year >= 1950 and year <= 2100),
  price numeric(14, 2) not null check (price >= 0),
  currency text not null default 'USD',
  fuel_type text not null,
  transmission text not null,
  mileage integer not null default 0 check (mileage >= 0),
  mileage_unit text not null default 'km',
  engine_capacity text not null default '',
  seating_capacity integer not null default 4 check (seating_capacity > 0 and seating_capacity <= 20),
  exterior_details text not null default '',
  interior_details text not null default '',
  description text not null default '',
  status text not null default 'AVAILABLE' check (status in ('AVAILABLE', 'NOT AVAILABLE', 'SOLD')),
  is_featured boolean not null default false,
  is_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_cars_status on public.cars(status);
create index if not exists idx_cars_brand on public.cars(brand);
create index if not exists idx_cars_year on public.cars(year desc);
create index if not exists idx_cars_price on public.cars(price);
create index if not exists idx_cars_featured on public.cars(is_featured) where is_featured = true;
create index if not exists idx_cars_created_at on public.cars(created_at desc);

drop trigger if exists set_cars_updated_at on public.cars;
create trigger set_cars_updated_at
  before update on public.cars
  for each row execute function public.handle_updated_at();

-- 4. Car Images Table
create table if not exists public.car_images (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references public.cars(id) on delete cascade,
  image_url text not null,
  storage_path text,
  alt_text text not null default '',
  is_cover boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_car_images_car_id on public.car_images(car_id, sort_order asc);

-- 5. Website Settings Singleton Table
create table if not exists public.website_settings (
  id integer primary key default 1 check (id = 1),
  showroom_name text not null default 'AURELIA MOTORS',
  logo_url text not null default '',
  whatsapp_number text not null default '+15550192834',
  phone_number text not null default '+1 (555) 019-2834',
  email text not null default 'concierge@aureliamotors.com',
  address text not null default '450 Luxury Boulevard, Beverly Hills, CA 90210',
  google_maps_url text not null default 'https://maps.google.com/?q=Beverly+Hills+CA+90210',
  facebook_url text not null default 'https://facebook.com',
  instagram_url text not null default 'https://instagram.com',
  youtube_url text not null default 'https://youtube.com',
  opening_hours text not null default 'Mon – Sat: 9:00 AM – 7:30 PM | Sun: By Private Appointment',
  homepage_headline text not null default 'Find Your Dream Car Today.',
  homepage_description text not null default 'Discover premium cars at the best value.',
  about_content text not null default 'Founded on a passion for automotive excellence, Aurelia Motors curates low-mileage, certified luxury and performance vehicles. Every automobile undergoes a comprehensive multi-point mechanical and provenance inspection before entering our showroom floor.',
  updated_at timestamptz not null default now()
);

drop trigger if exists set_website_settings_updated_at on public.website_settings;
create trigger set_website_settings_updated_at
  before update on public.website_settings
  for each row execute function public.handle_updated_at();

-- Insert default settings row if absent
insert into public.website_settings (id)
values (1)
on conflict (id) do nothing;

-- 6. Contact Inquiries Table
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text not null,
  subject text not null,
  message text not null,
  status text not null default 'NEW' check (status in ('NEW', 'READ', 'REPLIED', 'ARCHIVED')),
  car_id uuid references public.cars(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_inquiries_created_at on public.contact_inquiries(created_at desc);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================

alter table public.admin_profiles enable row level security;
alter table public.cars enable row level security;
alter table public.car_images enable row level security;
alter table public.website_settings enable row level security;
alter table public.contact_inquiries enable row level security;

-- admin_profiles policies
drop policy if exists "Admins can view own profile" on public.admin_profiles;
create policy "Admins can view own profile"
  on public.admin_profiles for select
  using (auth.uid() = id or public.is_admin());

-- cars policies
drop policy if exists "Public can view visible cars" on public.cars;
create policy "Public can view visible cars"
  on public.cars for select
  using (is_visible = true or public.is_admin());

drop policy if exists "Admins can insert cars" on public.cars;
create policy "Admins can insert cars"
  on public.cars for insert
  with check (public.is_admin());

drop policy if exists "Admins can update cars" on public.cars;
create policy "Admins can update cars"
  on public.cars for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete cars" on public.cars;
create policy "Admins can delete cars"
  on public.cars for delete
  using (public.is_admin());

-- car_images policies
drop policy if exists "Public can view images of visible cars" on public.car_images;
create policy "Public can view images of visible cars"
  on public.car_images for select
  using (
    exists (
      select 1 from public.cars c
      where c.id = car_id and (c.is_visible = true or public.is_admin())
    )
  );

drop policy if exists "Admins can insert car images" on public.car_images;
create policy "Admins can insert car images"
  on public.car_images for insert
  with check (public.is_admin());

drop policy if exists "Admins can update car images" on public.car_images;
create policy "Admins can update car images"
  on public.car_images for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete car images" on public.car_images;
create policy "Admins can delete car images"
  on public.car_images for delete
  using (public.is_admin());

-- website_settings policies
drop policy if exists "Public can view website settings" on public.website_settings;
create policy "Public can view website settings"
  on public.website_settings for select
  using (true);

drop policy if exists "Admins can insert website settings" on public.website_settings;
create policy "Admins can insert website settings"
  on public.website_settings for insert
  with check (public.is_admin());

drop policy if exists "Admins can update website settings" on public.website_settings;
create policy "Admins can update website settings"
  on public.website_settings for update
  using (public.is_admin())
  with check (public.is_admin());

-- contact_inquiries policies
drop policy if exists "Anyone can submit contact inquiry" on public.contact_inquiries;
create policy "Anyone can submit contact inquiry"
  on public.contact_inquiries for insert
  with check (
    char_length(trim(customer_name)) > 0
    and char_length(trim(email)) > 0
    and char_length(trim(message)) > 0
  );

drop policy if exists "Admins can view contact inquiries" on public.contact_inquiries;
create policy "Admins can view contact inquiries"
  on public.contact_inquiries for select
  using (public.is_admin());

drop policy if exists "Admins can update contact inquiries" on public.contact_inquiries;
create policy "Admins can update contact inquiries"
  on public.contact_inquiries for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admins can delete contact inquiries" on public.contact_inquiries;
create policy "Admins can delete contact inquiries"
  on public.contact_inquiries for delete
  using (public.is_admin());

-- ============================================================================
-- SUPABASE STORAGE BUCKET & POLICIES
-- ============================================================================

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'showroom-media',
  'showroom-media',
  true,
  10485760, -- 10 MB per image
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
  set public = true,
      file_size_limit = 10485760,
      allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'image/avif'];

drop policy if exists "Public read access for showroom-media" on storage.objects;
create policy "Public read access for showroom-media"
  on storage.objects for select
  using (bucket_id = 'showroom-media');

drop policy if exists "Admins can upload to showroom-media" on storage.objects;
create policy "Admins can upload to showroom-media"
  on storage.objects for insert
  with check (bucket_id = 'showroom-media' and public.is_admin());

drop policy if exists "Admins can update showroom-media" on storage.objects;
create policy "Admins can update showroom-media"
  on storage.objects for update
  using (bucket_id = 'showroom-media' and public.is_admin());

drop policy if exists "Admins can delete from showroom-media" on storage.objects;
create policy "Admins can delete from showroom-media"
  on storage.objects for delete
  using (bucket_id = 'showroom-media' and public.is_admin());

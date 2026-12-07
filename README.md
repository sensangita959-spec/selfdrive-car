# Aurelia Motors — Premium Luxury Car Showroom Platform

A complete, production-ready luxury automotive dealership web application built with **Next.js (App Router + TypeScript)**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Supabase** (PostgreSQL, Auth, Storage, Row Level Security).

---

## Key Features

- **Luxury Public Showroom**:
  - **Homepage**: Full-width cinematic Hero, Featured Cars, Dynamic Available Inventory, Why Choose Us, About Our Showroom, Client Testimonials, Contact Section, and Footer.
  - **Available Cars Catalog (`/cars`)**: Live search + multi-criteria filtering (Brand, Price Range, Year, Fuel Type, Transmission, Availability) + sorting (Newest, Price Low–High, Price High–Low).
  - **Vehicle Detail Pages (`/cars/[slug]`)**: Interactive photo gallery with lightbox viewer, full technical specs, exterior/interior breakdown, availability status (`AVAILABLE`, `NOT AVAILABLE`, `SOLD`), and pre-filled WhatsApp Booking Inquiry.
  - **WhatsApp Click-to-Chat Integration**: Automatically composes vehicle details (`Car`, `Brand`, `Model`, `Year`, `Price`, `Website URL`) using the admin-configured showroom WhatsApp number.
  - **Contact System (`/contact`)**: Validated contact inquiry form stored in `contact_inquiries` (when Supabase is configured) with one-click WhatsApp continuation.
- **Hidden 7-Click Admin Trigger & Secure Dashboard**:
  - Clicking the header showroom logo **7 times within 5 seconds** (desktop or mobile) opens `/admin/login`. Normal clicks navigate to the homepage; no visible admin link appears publicly.
  - Protected by **Supabase Auth** (`email/password`), Next.js SSR/middleware route protection, and PostgreSQL **Row Level Security (`public.is_admin()`)** verifying `admin_profiles`.
  - Manage vehicles (add, edit, delete, feature/unfeature, toggle visibility, update availability), upload/reorder multiple photos to Supabase Storage (`showroom-media`), edit all website/contact/social settings, and manage customer inquiries.
- **Graceful Demo Mode**:
  - If Supabase environment variables are not configured yet, the site clearly identifies **Demo Inventory Mode** with sample vehicles without pretending live database connectivity.

---

## 1. Environment Variables Setup

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

> **Security Note:** Never place your Supabase `service_role` key in frontend code or `NEXT_PUBLIC_*` variables.

---

## 2. Supabase Database & Storage Setup

1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** in your Supabase Dashboard.
3. Run the entire contents of `supabase/schema.sql`. This creates:
   - `cars`, `car_images`, `admin_profiles`, `website_settings`, `contact_inquiries`
   - `public.is_admin()` helper function & strict Row Level Security (RLS) policies
   - `showroom-media` public storage bucket with admin-only upload/delete policies
4. *(Optional)* Run `supabase/seed.sql` in the SQL Editor to populate initial demo vehicles in PostgreSQL.

---

## 3. Creating Your First Admin Account

1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user**.
2. Enter your admin email and a strong password, and copy the created user's **UUID** (`id`).
3. Run this SQL in **SQL Editor** (replacing the UUID and email):

```sql
insert into public.admin_profiles (id, email, full_name, role, is_active)
values (
  'PASTE-AUTH-USER-UUID-HERE',
  'admin@yourshowroom.com',
  'Showroom Director',
  'super_admin',
  true
);
```

4. On your live website, click the showroom logo **7 times within 5 seconds** (or visit `/admin/login`) and sign in with your admin email and password.

---

## 4. Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## 5. Deployment (Vercel Recommended)

1. Push the project to GitHub / GitLab / Bitbucket.
2. Import the repository into [Vercel](https://vercel.com).
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` (your production domain, e.g. `https://www.yourshowroom.com`) in Vercel Project Environment Variables.
4. Deploy. Update `NEXT_PUBLIC_SITE_URL` so `sitemap.xml`, `robots.txt`, Open Graph metadata, and WhatsApp vehicle links point to your production domain.

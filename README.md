# Nanu cars — Vehicle Dealership & Admin Portal

A fast, responsive car import and sales website built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Public Storefront (`/`)**: Deep navy (`#14213D`) hero section with light grey (`#F5F6F8`) surfaces and orange (`#F57C00`) accents, featured newest vehicles, "Why Choose Us" trust section, contact details, and footer.
- **Inventory Catalog (`/cars`)**: Live available cars from Supabase with search, make/year/price filters, and sorting.
- **Vehicle Detail Page (`/cars/:id`)**: Photo gallery with thumbnails, full specifications in ETB, bulleted features, one-click `Call Now`, and pre-filled customer inquiry form saved to Supabase.
- **Admin Dashboard (`/admin`)**: Protected by Supabase Auth (email & password). Includes vehicle CRUD, multi-photo upload to Supabase Storage (`car-images`), `Mark as Sold` / `Mark Available` toggle, confirmed deletion, and an Inquiries tab.

## Setup Instructions

### 1. Set Up Your Supabase Database & Storage
1. Open your project in [Supabase](https://supabase.com/).
2. Open **SQL Editor -> New Query**, paste the contents of `supabase/schema.sql`, and click **Run**.
   - Creates `cars` and `inquiries` tables with Row Level Security (RLS).
   - Creates the public `car-images` Storage bucket with authenticated-only write access.
3. *(Optional)* Run `supabase/seed.sql` in **SQL Editor -> New Query** to populate 3 sample imported vehicles in ETB.

### 2. Create an Admin User
1. In your Supabase dashboard, go to **Authentication -> Users**.
2. Click **Add user -> Create new user** and enter the admin email and password you will use at `/admin`.

### 3. Configure Environment Variables (AI Studio Secrets or `.env`)
Copy your **Project URL** and **`anon` `public` key** from Supabase **Project Settings -> API** (never use the `service_role` secret), and add them in AI Studio **Settings -> Secrets** (or `.env.local` for local dev):

```env
VITE_SUPABASE_URL="https://your-project-ref.supabase.co"
VITE_SUPABASE_ANON_KEY="your-supabase-anon-key"
```

### 4. Customize Company Details & Colors
- **Company name, phone, location, hours**: Edit `src/config/company.ts`.
- **Color palette (60-30-10)**: Edit the CSS variables at the top of `src/index.css`.

### 5. Run Locally
```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

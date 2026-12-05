# Nanu cars — Vehicle Dealership & Admin Portal

A fast, responsive car import and sales website built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- **Public Storefront (`/`)**: Deep navy (`#14213D`) hero section with light grey (`#F5F6F8`) surfaces and orange (`#F57C00`) accents, featured newest vehicles, "Why Choose Us" trust section, contact details, and footer.
- **Inventory Catalog (`/cars`)**: Live available cars from Supabase with search, make/year/price filters, and sorting.
- **Vehicle Detail Page (`/cars/:id`)**: Photo gallery with thumbnails, full specifications in ETB, bulleted features, one-click `Call Now`, and pre-filled customer inquiry form saved to Supabase.
- **Admin Dashboard (`/admin`)**: Protected by Supabase Auth (email & password). Includes vehicle CRUD, multi-photo upload to Supabase Storage (`car-images`), `Mark as Sold` / `Mark Available` toggle, confirmed deletion, and an Inquiries tab.

## Setup Instructions

### 1. Create a Supabase Project
1. Create a new project in [Supabase](https://supabase.com/).
2. Open **SQL Editor -> New Query**, paste the contents of `supabase/schema.sql`, and run it.
   - Creates `cars` and `inquiries` tables with Row Level Security (RLS).
   - Creates the public `car-images` Storage bucket with authenticated-only write access.

### 2. Create an Admin User
1. In your Supabase dashboard, go to **Authentication -> Users**.
2. Click **Add user -> Create new user** and enter the admin email and password you will use at `/admin`.

### 3. Configure Environment Variables
Add your Supabase Project URL and public anon key (found in **Project Settings -> API**):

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

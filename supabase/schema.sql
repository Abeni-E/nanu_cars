-- Run this script in the Supabase SQL Editor (Project -> SQL Editor -> New Query)

-- 1. Tables
create table if not exists public.cars (
  id uuid primary key default gen_random_uuid(),
  make text not null,
  model text not null,
  year integer not null check (year >= 1950 and year <= 2100),
  price numeric not null check (price >= 0),
  mileage integer not null default 0 check (mileage >= 0),
  fuel_type text not null default 'Petrol',
  transmission text not null default 'Automatic',
  color text not null default '',
  condition text not null default 'Foreign Used',
  description text not null default '',
  features text[] not null default '{}',
  images text[] not null default '{}',
  status text not null default 'available' check (status in ('available', 'sold')),
  created_at timestamptz not null default now()
);

create index if not exists idx_cars_status_created_at
  on public.cars (status, created_at desc);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  car_id uuid references public.cars(id) on delete set null,
  name text not null,
  phone text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_inquiries_created_at
  on public.inquiries (created_at desc);

-- 2. Enable Row Level Security
alter table public.cars enable row level security;
alter table public.inquiries enable row level security;

-- 3. RLS Policies for "cars"
drop policy if exists "Public can view available cars" on public.cars;
create policy "Public can view available cars"
  on public.cars
  for select
  to anon, authenticated
  using (status = 'available');

drop policy if exists "Authenticated users have full access to cars" on public.cars;
create policy "Authenticated users have full access to cars"
  on public.cars
  for all
  to authenticated
  using (true)
  with check (true);

-- 4. RLS Policies for "inquiries"
drop policy if exists "Anyone can submit inquiries" on public.inquiries;
create policy "Anyone can submit inquiries"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists "Authenticated users can view inquiries" on public.inquiries;
create policy "Authenticated users can view inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

-- 5. Storage Bucket "car-images"
insert into storage.buckets (id, name, public)
values ('car-images', 'car-images', true)
on conflict (id) do update set public = true;

drop policy if exists "Public read access for car images" on storage.objects;
create policy "Public read access for car images"
  on storage.objects
  for select
  to public
  using (bucket_id = 'car-images');

drop policy if exists "Authenticated users can upload car images" on storage.objects;
create policy "Authenticated users can upload car images"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'car-images');

drop policy if exists "Authenticated users can update car images" on storage.objects;
create policy "Authenticated users can update car images"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'car-images')
  with check (bucket_id = 'car-images');

drop policy if exists "Authenticated users can delete car images" on storage.objects;
create policy "Authenticated users can delete car images"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'car-images');

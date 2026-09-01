-- ==========================================================================
-- Ikram Jewellers - Supabase PostgreSQL Database Schema
-- Run this in your Supabase SQL Editor to initialize tables and RLS policies
-- ==========================================================================

-- 1. CLEANUP EXISTING TABLES (Caution: Drops existing data)
drop table if exists public.products cascade;
drop table if exists public.settings cascade;
drop table if exists public.users cascade;


-- 2. CREATE PRODUCTS TABLE
create table public.products (
    id uuid default gen_random_uuid() primary key,
    name text not null,
    "referenceCode" text,
    "basePrice" numeric default 0,
    "estimatedWeight" text,
    "metalPurity" text,
    category text,
    description text,
    listed boolean default true,
    "imageUrl" text,
    "createdAt" timestamptz default now(),
    "updatedAt" timestamptz default now()
);


-- 3. CREATE SITE SETTINGS TABLE
create table public.settings (
    key text primary key,
    "websiteName" text default 'IKRAM JEWELLERS',
    "logoUrl" text,
    "brandIconUrl" text,
    "updatedAt" timestamptz default now()
);


-- 4. CREATE USERS ROLE/RBAC TABLE
create table public.users (
    id uuid references auth.users on delete cascade primary key,
    "isAdmin" boolean default false,
    "createdAt" timestamptz default now()
);


-- 5. ENABLE ROW LEVEL SECURITY (RLS)
alter table public.products enable row level security;
alter table public.settings enable row level security;
alter table public.users enable row level security;


-- 6. CREATE SECURITY DEFINER HELPER FUNCTION (Bypasses RLS recursion)
create or replace function public.is_admin()
returns boolean as $$
begin
  return exists (
    select 1 from public.users
    where id = auth.uid() and "isAdmin" = true
  );
end;
$$ language plpgsql security definer;


-- 7. CONFIGURE RLS SECURITY POLICIES

-- Products Policies
create policy "Allow public read access to products"
on public.products for select
using (true);

create policy "Allow admin write access to products"
on public.products for all
using (public.is_admin());

-- Settings Policies
create policy "Allow public read access to settings"
on public.settings for select
using (true);

create policy "Allow admin write access to settings"
on public.settings for all
using (public.is_admin());

-- Users RBAC Policies
create policy "Allow select own user"
on public.users for select
using (auth.uid() = id);

create policy "Allow admin all access to users"
on public.users for all
using (public.is_admin());


-- 8. DEFAULT WEBSITE SETTINGS SEED RECORD
insert into public.settings (key, "websiteName")
values ('site', 'IKRAM JEWELLERS')
on conflict (key) do nothing;


-- 9. CREATE STORAGE BUCKET & RLS POLICIES

-- Create the bucket if it does not exist, and ensure it is public
insert into storage.buckets (id, name, public)
values ('jewellery-images', 'jewellery-images', true)
on conflict (id) do update set public = true;

-- Enable RLS on storage.objects (usually enabled by default in Supabase)
alter table storage.objects enable row level security;

-- Drop existing policies if any
drop policy if exists "Allow public read access to storage objects" on storage.objects;
drop policy if exists "Allow admin insert access to storage objects" on storage.objects;
drop policy if exists "Allow admin update access to storage objects" on storage.objects;
drop policy if exists "Allow admin delete access to storage objects" on storage.objects;

-- Create storage policies
create policy "Allow public read access to storage objects"
on storage.objects for select
using (bucket_id = 'jewellery-images');

create policy "Allow admin insert access to storage objects"
on storage.objects for insert
to authenticated
with check (
    bucket_id = 'jewellery-images' 
    and public.is_admin()
);

create policy "Allow admin update access to storage objects"
on storage.objects for update
to authenticated
using (
    bucket_id = 'jewellery-images' 
    and public.is_admin()
);

create policy "Allow admin delete access to storage objects"
on storage.objects for delete
to authenticated
using (
    bucket_id = 'jewellery-images' 
    and public.is_admin()
);

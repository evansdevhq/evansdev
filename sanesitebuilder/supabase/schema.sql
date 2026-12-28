-- SaneSiteBuilder backend tables for Supabase project ghgcrsjwpsywqwxfbhvx
-- Run once in Supabase Dashboard > SQL Editor. Safe to re-run.
create table if not exists public.ssb_sites (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  type text not null,
  subtype text,
  owner_email text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.ssb_sites enable row level security;
drop policy if exists "ssb public read" on public.ssb_sites;
create policy "ssb public read" on public.ssb_sites for select using (true);
drop policy if exists "ssb public insert" on public.ssb_sites;
create policy "ssb public insert" on public.ssb_sites for insert with check (true);
drop policy if exists "ssb public update" on public.ssb_sites;
create policy "ssb public update" on public.ssb_sites for update using (true) with check (true);
create index if not exists ssb_sites_slug_idx on public.ssb_sites (slug);

-- Members joining with email/username/position, and CV builder records
create table if not exists public.ssb_members (
  id uuid primary key default gen_random_uuid(),
  site_slug text not null,
  name text not null,
  email text not null,
  username text,
  department text,
  position text,
  phone text,
  created_at timestamptz default now(),
  unique(site_slug, email)
);
alter table public.ssb_members enable row level security;
drop policy if exists "ssb members read" on public.ssb_members;
create policy "ssb members read" on public.ssb_members for select using (true);
drop policy if exists "ssb members insert" on public.ssb_members;
create policy "ssb members insert" on public.ssb_members for insert with check (true);

create table if not exists public.ssb_cvs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text,
  template text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);
alter table public.ssb_cvs enable row level security;
drop policy if exists "ssb cvs insert" on public.ssb_cvs;
create policy "ssb cvs insert" on public.ssb_cvs for insert with check (true);
-- No public read policy on ssb_cvs: CV details stay private.

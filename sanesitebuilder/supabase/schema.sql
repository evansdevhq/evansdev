-- SaneSiteBuilder SECURE backend — Supabase project sanewise (ghgcrsjwpsywqwxfbhvx)
-- Evans: paste this WHOLE file once in Supabase Dashboard > SQL Editor > Run.
-- Safe to re-run. It replaces the old unsafe public policies.
--
-- Security model:
-- * Tables have NO public read/write policies. Visitors cannot list sites,
--   member emails/phones, results, CVs or password hashes.
-- * The app only calls the functions below (RPC). Public visitors get only
--   the public website data (no password hash, no members, no results).
-- * Dashboard access is checked on the server with a bcrypt password hash.
-- * Member joining and result checking return only what that person needs.
create extension if not exists pgcrypto;

create table if not exists public.ssb_sites (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  type text not null,
  subtype text,
  owner_email text,
  pass_hash text,
  public_data jsonb not null default '{}'::jsonb,
  members jsonb not null default '[]'::jsonb,
  results jsonb not null default '[]'::jsonb,
  failed_logins int not null default 0,
  locked_until timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
-- Upgrade path if the old table shape was ever created:
alter table public.ssb_sites add column if not exists pass_hash text;
alter table public.ssb_sites add column if not exists public_data jsonb not null default '{}'::jsonb;
alter table public.ssb_sites add column if not exists members jsonb not null default '[]'::jsonb;
alter table public.ssb_sites add column if not exists results jsonb not null default '[]'::jsonb;
alter table public.ssb_sites add column if not exists failed_logins int not null default 0;
alter table public.ssb_sites add column if not exists locked_until timestamptz;
create index if not exists ssb_sites_slug_idx on public.ssb_sites (slug);

create table if not exists public.ssb_cvs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  title text,
  template text,
  data jsonb not null default '{}'::jsonb,
  created_at timestamptz default now()
);

-- Lock the tables: RLS on, no anon/authenticated policies, no direct grants.
alter table public.ssb_sites enable row level security;
alter table public.ssb_cvs enable row level security;
drop policy if exists "ssb public read" on public.ssb_sites;
drop policy if exists "ssb public insert" on public.ssb_sites;
drop policy if exists "ssb public update" on public.ssb_sites;
drop policy if exists "ssb cvs insert" on public.ssb_cvs;
revoke all on public.ssb_sites from anon, authenticated;
revoke all on public.ssb_cvs from anon, authenticated;
-- Old member table (if created) is private too; members now live in ssb_sites.
do $$ begin
  if to_regclass('public.ssb_members') is not null then
    execute 'alter table public.ssb_members enable row level security';
    execute 'drop policy if exists "ssb members read" on public.ssb_members';
    execute 'drop policy if exists "ssb members insert" on public.ssb_members';
    execute 'revoke all on public.ssb_members from anon, authenticated';
  end if;
end $$;

-- Strip anything private from data before it can be shown publicly.
create or replace function public.ssb_public_only(d jsonb) returns jsonb
language sql immutable as $$
  select coalesce(d,'{}'::jsonb) - 'passHash' - 'pass_hash' - 'members' - 'results' - 'password'
$$;

create or replace function public.ssb_create_site(
  p_slug text, p_name text, p_type text, p_subtype text,
  p_owner_email text, p_password text, p_public_data jsonb)
returns text language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_slug !~ '^[a-z0-9][a-z0-9-]{1,60}$' then return 'bad_slug'; end if;
  if length(coalesce(p_password,'')) < 6 then return 'weak_password'; end if;
  if exists (select 1 from public.ssb_sites where slug = p_slug) then return 'taken'; end if;
  insert into public.ssb_sites(slug,name,type,subtype,owner_email,pass_hash,public_data)
  values (p_slug,p_name,p_type,p_subtype,p_owner_email,
          extensions.crypt(p_password, extensions.gen_salt('bf')),
          public.ssb_public_only(p_public_data));
  return 'ok';
end $$;

create or replace function public.ssb_get_public_site(p_slug text)
returns jsonb language sql security definer set search_path = public as $$
  select public.ssb_public_only(public_data) from public.ssb_sites where slug = p_slug
$$;

create or replace function public.ssb_dashboard_login(p_slug text, p_password text)
returns jsonb language plpgsql security definer set search_path = public, extensions as $$
declare r public.ssb_sites%rowtype;
begin
  select * into r from public.ssb_sites where slug = p_slug;
  if not found or r.pass_hash is null then return null; end if;
  if r.locked_until is not null and r.locked_until > now() then return jsonb_build_object('error','locked'); end if;
  if r.pass_hash <> extensions.crypt(p_password, r.pass_hash) then
    update public.ssb_sites set failed_logins = failed_logins + 1,
      locked_until = case when failed_logins + 1 >= 8 then now() + interval '15 minutes' else locked_until end
      where slug = p_slug;
    return null;
  end if;
  update public.ssb_sites set failed_logins = 0, locked_until = null where slug = p_slug;
  return jsonb_build_object('public_data', public.ssb_public_only(r.public_data),
                            'members', r.members, 'results', r.results,
                            'owner_email', r.owner_email);
end $$;

create or replace function public.ssb_update_site(
  p_slug text, p_password text, p_public_data jsonb, p_members jsonb, p_results jsonb)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare r public.ssb_sites%rowtype;
begin
  select * into r from public.ssb_sites where slug = p_slug;
  if not found or r.pass_hash is null then return false; end if;
  if r.locked_until is not null and r.locked_until > now() then return false; end if;
  if r.pass_hash <> extensions.crypt(p_password, r.pass_hash) then
    update public.ssb_sites set failed_logins = failed_logins + 1,
      locked_until = case when failed_logins + 1 >= 8 then now() + interval '15 minutes' else locked_until end
      where slug = p_slug;
    return false;
  end if;
  update public.ssb_sites set
    public_data = public.ssb_public_only(p_public_data),
    members = coalesce(p_members,'[]'::jsonb),
    results = coalesce(p_results,'[]'::jsonb),
    name = coalesce(p_public_data->>'name', name),
    updated_at = now()
  where slug = p_slug;
  return true;
end $$;

create or replace function public.ssb_join_site(
  p_slug text, p_name text, p_email text, p_username text,
  p_dept text, p_position text, p_phone text)
returns text language plpgsql security definer set search_path = public as $$
declare r public.ssb_sites%rowtype;
begin
  if coalesce(p_name,'') = '' or coalesce(p_email,'') !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then return 'bad_details'; end if;
  select * into r from public.ssb_sites where slug = p_slug for update;
  if not found then return 'not_found'; end if;
  if exists (select 1 from jsonb_array_elements(r.members) m
             where lower(coalesce(m->>'email','')) = lower(p_email)) then return 'already_joined'; end if;
  update public.ssb_sites set members = members || jsonb_build_array(jsonb_build_object(
    'name',p_name,'email',p_email,'username',p_username,'dept',p_dept,
    'position',p_position,'phone',p_phone,'joined',now())), updated_at = now()
  where slug = p_slug;
  return 'ok';
end $$;

create or replace function public.ssb_check_result(p_slug text, p_student text)
returns jsonb language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(x), '[]'::jsonb)
  from public.ssb_sites s, jsonb_array_elements(s.results) x
  where s.slug = p_slug
    and lower(trim(coalesce(x->>'student',''))) = lower(trim(coalesce(p_student,'')))
$$;

create or replace function public.ssb_save_cv(p_name text, p_title text, p_template text, p_data jsonb)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  insert into public.ssb_cvs(name,title,template,data)
  values (p_name,p_title,p_template,coalesce(p_data,'{}'::jsonb));
  return true;
end $$;

revoke all on function public.ssb_public_only(jsonb) from public, anon, authenticated;
grant execute on function public.ssb_create_site(text,text,text,text,text,text,jsonb) to anon, authenticated;
grant execute on function public.ssb_get_public_site(text) to anon, authenticated;
grant execute on function public.ssb_dashboard_login(text,text) to anon, authenticated;
grant execute on function public.ssb_update_site(text,text,jsonb,jsonb,jsonb) to anon, authenticated;
grant execute on function public.ssb_join_site(text,text,text,text,text,text,text) to anon, authenticated;
grant execute on function public.ssb_check_result(text,text) to anon, authenticated;
grant execute on function public.ssb_save_cv(text,text,text,jsonb) to anon, authenticated;

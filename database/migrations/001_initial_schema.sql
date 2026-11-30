-- Professionals Wise Hub: initial schema
-- Run this once in Supabase: SQL Editor > New query > paste > Run.
-- Safe to run again; it will not duplicate anything.

-- 1. Profiles: who is an administrator ------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Helper used by every admin-only policy below.
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

drop policy if exists "profiles: read own row" on public.profiles;
create policy "profiles: read own row"
  on public.profiles for select
  to authenticated
  using (id = auth.uid());

-- Make the first administrator (your Supabase Auth user).
insert into public.profiles (id, email, role)
values ('5b44afd4-f02f-4740-9267-5ec2150df102', 'shahid.iqb1983@gmail.com', 'admin')
on conflict (id) do update set role = 'admin';

-- 2. Site settings: contact and social details edited in the admin portal --
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  phone text not null default '',
  whatsapp text not null default '',
  email text not null default '',
  hours text not null default '',
  linkedin text not null default '',
  instagram text not null default '',
  facebook text not null default '',
  youtube text not null default '',
  updated_at timestamptz not null default now()
);

insert into public.site_settings (id, phone, whatsapp)
values (1, '+966 56 718 7889', '+966 56 718 7889')
on conflict (id) do nothing;

alter table public.site_settings enable row level security;

drop policy if exists "site_settings: anyone can read" on public.site_settings;
create policy "site_settings: anyone can read"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "site_settings: admin can update" on public.site_settings;
create policy "site_settings: admin can update"
  on public.site_settings for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 3. Inquiries: messages sent from the website contact form ---------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  topic text not null default '' check (char_length(topic) <= 120),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now(),
  handled boolean not null default false
);

alter table public.inquiries enable row level security;

-- Visitors may send an inquiry but can never read, change or delete any.
drop policy if exists "inquiries: anyone can submit" on public.inquiries;
create policy "inquiries: anyone can submit"
  on public.inquiries for insert
  to anon, authenticated
  with check (handled = false);

drop policy if exists "inquiries: admin can read" on public.inquiries;
create policy "inquiries: admin can read"
  on public.inquiries for select
  to authenticated
  using (public.is_admin());

drop policy if exists "inquiries: admin can update" on public.inquiries;
create policy "inquiries: admin can update"
  on public.inquiries for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "inquiries: admin can delete" on public.inquiries;
create policy "inquiries: admin can delete"
  on public.inquiries for delete
  to authenticated
  using (public.is_admin());

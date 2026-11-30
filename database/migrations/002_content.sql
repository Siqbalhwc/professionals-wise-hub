-- Professionals Wise Hub: blog posts, study resources and file storage
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Safe to run again. Run 001_initial_schema.sql first.

-- Permissions the website and admin need (visitors read, only the admin writes).
grant usage on schema public to anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant update on public.site_settings to authenticated;
grant insert on public.inquiries to anon, authenticated;
grant select, update, delete on public.inquiries to authenticated;
grant select on public.profiles to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- 1. Blog posts ---------------------------------------------------------
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 120),
  title text not null check (char_length(title) between 1 and 200),
  excerpt text not null default '' check (char_length(excerpt) <= 400),
  body text not null default '',
  cover_url text not null default '',
  category text not null default '' check (char_length(category) <= 80),
  keywords text[] not null default '{}',
  seo_title text not null default '' check (char_length(seo_title) <= 120),
  meta_description text not null default '' check (char_length(meta_description) <= 320),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.posts enable row level security;

drop policy if exists "posts: read published or admin" on public.posts;
create policy "posts: read published or admin"
  on public.posts for select
  to anon, authenticated
  using (status = 'published' or public.is_admin());

drop policy if exists "posts: admin insert" on public.posts;
create policy "posts: admin insert"
  on public.posts for insert to authenticated
  with check (public.is_admin());

drop policy if exists "posts: admin update" on public.posts;
create policy "posts: admin update"
  on public.posts for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "posts: admin delete" on public.posts;
create policy "posts: admin delete"
  on public.posts for delete to authenticated
  using (public.is_admin());

grant select on public.posts to anon, authenticated;
grant insert, update, delete on public.posts to authenticated;

-- 2. Study resources ----------------------------------------------------
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  description text not null default '' check (char_length(description) <= 600),
  subject text not null default '' check (char_length(subject) <= 120),
  kind text not null check (kind in ('pdf', 'video', 'image', 'text', 'link')),
  file_url text not null default '',
  external_url text not null default '',
  body text not null default '',
  published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.resources enable row level security;

drop policy if exists "resources: read published or admin" on public.resources;
create policy "resources: read published or admin"
  on public.resources for select
  to anon, authenticated
  using (published = true or public.is_admin());

drop policy if exists "resources: admin insert" on public.resources;
create policy "resources: admin insert"
  on public.resources for insert to authenticated
  with check (public.is_admin());

drop policy if exists "resources: admin update" on public.resources;
create policy "resources: admin update"
  on public.resources for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "resources: admin delete" on public.resources;
create policy "resources: admin delete"
  on public.resources for delete to authenticated
  using (public.is_admin());

grant select on public.resources to anon, authenticated;
grant insert, update, delete on public.resources to authenticated;

-- 3. File storage: one public bucket called "media" ------------------------
-- Anyone can view uploaded files; only the admin can upload, replace or delete.
-- 50 MB per file is the free-plan limit.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'media', 'media', true, 52428800,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif',
        'application/pdf', 'video/mp4', 'video/webm', 'text/plain']
)
on conflict (id) do update
  set public = true,
      file_size_limit = 52428800,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media: admin upload" on storage.objects;
create policy "media: admin upload"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admin replace" on storage.objects;
create policy "media: admin replace"
  on storage.objects for update to authenticated
  using (bucket_id = 'media' and public.is_admin())
  with check (bucket_id = 'media' and public.is_admin());

drop policy if exists "media: admin delete" on storage.objects;
create policy "media: admin delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'media' and public.is_admin());

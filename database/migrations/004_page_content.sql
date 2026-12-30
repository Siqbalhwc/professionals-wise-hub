-- Professionals Wise Hub: editable page headings and text
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Safe to run again. Run 001_initial_schema.sql first.
-- The website keeps showing the built-in wording until something is saved.

create table if not exists public.page_content (
  page text primary key check (char_length(page) between 1 and 120),
  fields jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.page_content enable row level security;

grant select on public.page_content to anon, authenticated;
grant insert, update, delete on public.page_content to authenticated;

drop policy if exists "page_content: anyone can read" on public.page_content;
create policy "page_content: anyone can read"
  on public.page_content for select
  to anon, authenticated
  using (true);

drop policy if exists "page_content: admin can insert" on public.page_content;
create policy "page_content: admin can insert"
  on public.page_content for insert to authenticated
  with check (public.is_admin());

drop policy if exists "page_content: admin can update" on public.page_content;
create policy "page_content: admin can update"
  on public.page_content for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists "page_content: admin can delete" on public.page_content;
create policy "page_content: admin can delete"
  on public.page_content for delete to authenticated
  using (public.is_admin());

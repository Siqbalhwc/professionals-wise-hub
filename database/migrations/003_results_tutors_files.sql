-- Professionals Wise Hub: student results, tutor profiles and private enquiry files
-- Run once in Supabase: SQL Editor > New query > paste > Run.
-- Safe to run again. Run 001_initial_schema.sql and 002_content.sql first.
-- The website keeps working if you have not run this yet: the new sections stay hidden.

-- 1. Student results (the sliding "Recent student results" section) ----------
-- Only add a result when the student has agreed to it being shown.
-- The "consent" column must be true or the database refuses the row.
create table if not exists public.student_results (
  id uuid primary key default gen_random_uuid(),
  student_name text not null check (char_length(student_name) between 1 and 60),
  subject text not null check (char_length(subject) between 1 and 120),
  course text not null default '' check (char_length(course) <= 120),
  term text not null default '' check (char_length(term) <= 60),
  marks_obtained numeric(6, 2) not null,
  marks_total numeric(6, 2) not null default 100,
  grade text not null default '' check (char_length(grade) <= 12),
  image_url text not null default '',
  consent boolean not null default false,
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  constraint student_results_marks_ok
    check (marks_total > 0 and marks_obtained >= 0 and marks_obtained <= marks_total),
  constraint student_results_consent_ok check (consent = true)
);

alter table public.student_results enable row level security;

grant select on public.student_results to anon, authenticated;
grant insert, update, delete on public.student_results to authenticated;

drop policy if exists "student_results: public can read published" on public.student_results;
create policy "student_results: public can read published"
  on public.student_results for select
  to anon, authenticated
  using (published = true);

drop policy if exists "student_results: admin can read all" on public.student_results;
create policy "student_results: admin can read all"
  on public.student_results for select
  to authenticated
  using (public.is_admin());

drop policy if exists "student_results: admin can insert" on public.student_results;
create policy "student_results: admin can insert"
  on public.student_results for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "student_results: admin can update" on public.student_results;
create policy "student_results: admin can update"
  on public.student_results for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "student_results: admin can delete" on public.student_results;
create policy "student_results: admin can delete"
  on public.student_results for delete
  to authenticated
  using (public.is_admin());

-- 2. Tutor profiles (the "Who teaches you" section) --------------------------
-- Add only true details: real name, real qualifications, real experience.
create table if not exists public.tutors (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  role text not null default '' check (char_length(role) <= 120),
  bio text not null default '' check (char_length(bio) <= 1200),
  credentials text not null default '' check (char_length(credentials) <= 1200),
  subjects text not null default '' check (char_length(subjects) <= 300),
  photo_url text not null default '',
  published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.tutors enable row level security;

grant select on public.tutors to anon, authenticated;
grant insert, update, delete on public.tutors to authenticated;

drop policy if exists "tutors: public can read published" on public.tutors;
create policy "tutors: public can read published"
  on public.tutors for select
  to anon, authenticated
  using (published = true);

drop policy if exists "tutors: admin can read all" on public.tutors;
create policy "tutors: admin can read all"
  on public.tutors for select
  to authenticated
  using (public.is_admin());

drop policy if exists "tutors: admin can insert" on public.tutors;
create policy "tutors: admin can insert"
  on public.tutors for insert
  to authenticated
  with check (public.is_admin());

drop policy if exists "tutors: admin can update" on public.tutors;
create policy "tutors: admin can update"
  on public.tutors for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "tutors: admin can delete" on public.tutors;
create policy "tutors: admin can delete"
  on public.tutors for delete
  to authenticated
  using (public.is_admin());

-- 3. Private storage for files students attach to the quote form -------------
-- The bucket is PRIVATE: visitors can add a file but nobody can list or open it
-- except the admin. 10 MB per file, documents and images only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'inquiry-files', 'inquiry-files', false, 10485760,
  array['application/pdf', 'image/jpeg', 'image/png', 'image/webp', 'text/plain', 'text/csv',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet']
)
on conflict (id) do update
  set public = false,
      file_size_limit = 10485760,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "inquiry-files: anyone can add" on storage.objects;
create policy "inquiry-files: anyone can add"
  on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'inquiry-files');

drop policy if exists "inquiry-files: admin can read" on storage.objects;
create policy "inquiry-files: admin can read"
  on storage.objects for select to authenticated
  using (bucket_id = 'inquiry-files' and public.is_admin());

drop policy if exists "inquiry-files: admin can delete" on storage.objects;
create policy "inquiry-files: admin can delete"
  on storage.objects for delete to authenticated
  using (bucket_id = 'inquiry-files' and public.is_admin());

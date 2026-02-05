-- Run this in Supabase SQL Editor (Dashboard > SQL Editor) to create tables.
-- After running, use the seed script or Dashboard to add first super_admin user.

-- Users: all login accounts (student, super_admin, semi_admin, teacher)
create table if not exists public.users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  password_hash text not null,
  role text not null check (role in ('student','super_admin','semi_admin','teacher')),
  name text not null,
  created_at timestamptz default now()
);

-- Student profile (extends user)
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade unique,
  class_section text not null default '',
  admission_no text not null default '',
  mobile text not null default '',
  dob text not null default '',
  roll_no text not null default '',
  gender text not null default '',
  date_of_admission text not null default '',
  student_type text not null default 'Day Scholar',
  aadhar text not null default '',
  category text not null default '',
  nationality text not null default 'Indian',
  email text not null default '',
  address text not null default '',
  house text not null default '',
  class_teacher text not null default '',
  father_name text not null default '',
  mother_name text not null default '',
  father_mobile text not null default '',
  mother_mobile text not null default '',
  guardian_name text not null default '',
  guardian_mobile text not null default '',
  guardian_relation text not null default '',
  subjects text[] default '{}',
  created_at timestamptz default now()
);

-- Teacher profile (extends user)
create table if not exists public.teachers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade unique,
  subject text not null default '',
  assigned_class text not null default '',
  created_at timestamptz default now()
);

-- Notices (admin/semi_admin can manage)
create table if not exists public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  date text not null default '',
  for_class text default null,
  created_at timestamptz default now()
);

-- Single-row settings (coaching name, session)
create table if not exists public.settings (
  id uuid primary key default gen_random_uuid(),
  coaching_name text not null default 'S.S. Classes',
  session text not null default '2025-2026',
  updated_at timestamptz default now()
);

-- Single-row exam popup
create table if not exists public.popup (
  id uuid primary key default gen_random_uuid(),
  title text not null default '',
  body text not null default '',
  enabled boolean not null default true,
  updated_at timestamptz default now()
);

-- Insert default settings row (id = fixed for easy upsert)
insert into public.settings (id, coaching_name, session)
values ('00000000-0000-0000-0000-000000000001'::uuid, 'S.S. Classes', '2025-2026')
on conflict (id) do nothing;

-- Insert default popup row
insert into public.popup (id, title, body, enabled)
values ('00000000-0000-0000-0000-000000000002'::uuid, 'Exam Timetable', 'Annual Examination 2025-26. Check notice board for date sheet.', true)
on conflict (id) do nothing;

-- RLS: enabled. API uses service_role key which bypasses RLS. No policies = only backend can access.
alter table public.users enable row level security;
alter table public.students enable row level security;
alter table public.teachers enable row level security;
alter table public.notices enable row level security;
alter table public.settings enable row level security;
alter table public.popup enable row level security;

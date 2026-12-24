-- Salam Global Career: database awal aplikasi absensi
-- Jalankan seluruh SQL ini di Supabase SQL Editor.
create extension if not exists pgcrypto;

create type public.app_role as enum ('admin','teacher');
create type public.attendance_status as enum ('H','S','I','A','T');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.app_role not null default 'teacher',
  created_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  schedule text,
  created_at timestamptz not null default now()
);

create table public.class_teachers (
  class_id uuid references public.classes(id) on delete cascade,
  teacher_id uuid references public.profiles(id) on delete cascade,
  primary key (class_id, teacher_id)
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  student_number text not null unique,
  full_name text not null,
  phone text,
  class_id uuid references public.classes(id) on delete set null,
  program text,
  japanese_level text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.meetings (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  meeting_date date not null default current_date,
  class_id uuid not null references public.classes(id) on delete cascade,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  meeting_id uuid not null references public.meetings(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  status public.attendance_status not null,
  note text,
  marked_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (meeting_id, student_id)
);

create index students_class_id_idx on public.students(class_id);
create index meetings_class_date_idx on public.meetings(class_id, meeting_date desc);
create index attendance_meeting_idx on public.attendance(meeting_id);

create or replace function public.current_role()
returns public.app_role language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid() $$;

create or replace function public.is_class_teacher(target_class uuid)
returns boolean language sql stable security definer set search_path = public
as $$ select exists(select 1 from public.class_teachers where class_id=target_class and teacher_id=auth.uid()) $$;

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.class_teachers enable row level security;
alter table public.students enable row level security;
alter table public.meetings enable row level security;
alter table public.attendance enable row level security;

create policy "profiles read self or admin" on public.profiles for select to authenticated
using (id=auth.uid() or public.current_role()='admin');
create policy "admin manage profiles" on public.profiles for all to authenticated
using (public.current_role()='admin') with check (public.current_role()='admin');

create policy "users see assigned classes" on public.classes for select to authenticated
using (public.current_role()='admin' or public.is_class_teacher(id));
create policy "admin manage classes" on public.classes for all to authenticated
using (public.current_role()='admin') with check (public.current_role()='admin');

create policy "read class teacher links" on public.class_teachers for select to authenticated
using (public.current_role()='admin' or teacher_id=auth.uid());
create policy "admin manage class teacher links" on public.class_teachers for all to authenticated
using (public.current_role()='admin') with check (public.current_role()='admin');

create policy "read students in permitted classes" on public.students for select to authenticated
using (public.current_role()='admin' or public.is_class_teacher(class_id));
create policy "admin manage students" on public.students for all to authenticated
using (public.current_role()='admin') with check (public.current_role()='admin');

create policy "read meetings in permitted classes" on public.meetings for select to authenticated
using (public.current_role()='admin' or public.is_class_teacher(class_id));
create policy "admin or assigned teacher create meetings" on public.meetings for insert to authenticated
with check (public.current_role()='admin' or public.is_class_teacher(class_id));
create policy "admin or assigned teacher update meetings" on public.meetings for update to authenticated
using (public.current_role()='admin' or public.is_class_teacher(class_id))
with check (public.current_role()='admin' or public.is_class_teacher(class_id));
create policy "admin delete meetings" on public.meetings for delete to authenticated
using (public.current_role()='admin');

create policy "read attendance in permitted classes" on public.attendance for select to authenticated
using (exists(select 1 from public.meetings m where m.id=meeting_id and (public.current_role()='admin' or public.is_class_teacher(m.class_id))));
create policy "admin or assigned teacher mark attendance" on public.attendance for insert to authenticated
with check (exists(select 1 from public.meetings m where m.id=meeting_id and (public.current_role()='admin' or public.is_class_teacher(m.class_id))));
create policy "admin or assigned teacher update attendance" on public.attendance for update to authenticated
using (exists(select 1 from public.meetings m where m.id=meeting_id and (public.current_role()='admin' or public.is_class_teacher(m.class_id))))
with check (exists(select 1 from public.meetings m where m.id=meeting_id and (public.current_role()='admin' or public.is_class_teacher(m.class_id))));
create policy "admin delete attendance" on public.attendance for delete to authenticated
using (public.current_role()='admin');

-- Setelah membuat akun melalui Authentication > Users, buat profil admin secara manual:
-- insert into public.profiles (id, full_name, role)
-- values ('UUID_DARI_AUTH_USERS', 'Administrator', 'admin');
-- Untuk pengajar, buat profile role='teacher' lalu hubungkan ke kelas:
-- insert into public.class_teachers (class_id, teacher_id) values ('UUID_KELAS','UUID_PENGAJAR');

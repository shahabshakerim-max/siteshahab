-- آینده‌نگار: Supabase schema
create extension if not exists pgcrypto;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);
create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null default '',
  level text not null default 'مبتدی',
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  body text not null default '',
  position integer not null default 0,
  published boolean not null default false,
  unique(course_id,position)
);
create table if not exists public.enrollments (
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  enrolled_at timestamptz not null default now(),
  primary key(user_id,course_id)
);
create table if not exists public.lesson_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed_at timestamptz not null default now(),
  primary key(user_id,lesson_id)
);
alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.lessons enable row level security;
alter table public.enrollments enable row level security;
alter table public.lesson_progress enable row level security;
create policy "Profiles are visible to their owner" on public.profiles for select using(auth.uid()=id);
create policy "Users can update their profile" on public.profiles for update using(auth.uid()=id) with check(auth.uid()=id);
create policy "Published courses are public" on public.courses for select using(published=true);
create policy "Published lessons are public" on public.lessons for select using(published=true and exists(select 1 from public.courses c where c.id=course_id and c.published=true));
create policy "Users can view own enrollments" on public.enrollments for select using(auth.uid()=user_id);
create policy "Users can enroll themselves" on public.enrollments for insert with check(auth.uid()=user_id);
create policy "Users can view own progress" on public.lesson_progress for select using(auth.uid()=user_id);
create policy "Users can update own progress" on public.lesson_progress for insert with check(auth.uid()=user_id);
create policy "Users can remove own progress" on public.lesson_progress for delete using(auth.uid()=user_id);
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id,display_name) values(new.id,coalesce(new.raw_user_meta_data->>'display_name',''));
  return new;
end; $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

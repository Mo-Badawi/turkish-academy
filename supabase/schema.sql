-- Turkish Academy — Supabase schema.
-- Run once in the Supabase dashboard: SQL Editor → New query → paste → Run.
-- Safe to run again (idempotent).
--
-- Model: Supabase Auth holds the accounts (email + password). Each learner's
-- progress is one JSON document in `learner_state` (same shape as `UserData`
-- in src/lib/model.ts). Row-level security lets a signed-in user read and write
-- only their own rows; the public anon key cannot see anyone else's data.

-- 1. Profiles: display name, filled automatically at sign-up.
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null default '',
  created_at timestamptz not null default now()
);

-- 2. Progress: one document per learner (capped at ~1 MB to prevent abuse).
create table if not exists public.learner_state (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  schema_version int not null default 1,
  updated_at timestamptz not null default now(),
  constraint learner_state_size check (pg_column_size(data) < 1000000)
);

-- Explicit table access (newer Supabase projects grant nothing by default).
-- The public (anon) key gets no access at all; signed-in users get only what
-- the app needs, and row-level security below limits them to their own rows.
revoke all on public.profiles, public.learner_state from anon, authenticated;
grant select, insert, update, delete on public.learner_state to authenticated;
grant select, update on public.profiles to authenticated;

alter table public.profiles enable row level security;
alter table public.learner_state enable row level security;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for all to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "own state" on public.learner_state;
create policy "own state" on public.learner_state for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- Create the profile row when someone signs up.
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'name', ''), 80))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- "Delete my account" in Settings: removes the auth user; profile and progress
-- are deleted with it (on delete cascade). A user can only delete themselves.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
revoke all on function public.handle_new_user() from public, anon, authenticated;

-- Turkish Academy — planned Supabase schema (NOT yet connected).
-- Today all data lives in the browser (src/lib/storage.ts). To enable cloud sync,
-- create these tables, enable Supabase Auth, and implement a storage adapter that
-- reads/writes `learner_state.data` (same shape as `UserData` in src/lib/model.ts).

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null,
  native_language text check (native_language in ('ar','en','other')) default 'other',
  ui_locale text check (ui_locale in ('ar','en','tr')) default 'en',
  theme text check (theme in ('light','dark','system')) default 'system',
  created_at timestamptz default now()
);

-- Whole learner document (progress, SRS cards, stats). Simple and versioned.
create table if not exists learner_state (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  schema_version int not null default 1,
  updated_at timestamptz default now()
);

-- Optional normalised tables for analytics / teacher dashboards later.
create table if not exists review_log (
  id bigserial primary key,
  user_id uuid references auth.users on delete cascade,
  vocab_id text not null,
  grade smallint check (grade between 1 and 4),
  reviewed_at timestamptz default now()
);
create table if not exists test_results (
  id bigserial primary key,
  user_id uuid references auth.users on delete cascade,
  test_id text not null,
  score real not null,
  passed boolean not null,
  taken_at timestamptz default now()
);

alter table profiles enable row level security;
alter table learner_state enable row level security;
alter table review_log enable row level security;
alter table test_results enable row level security;
create policy "own profile" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own state" on learner_state for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own reviews" on review_log for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own results" on test_results for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

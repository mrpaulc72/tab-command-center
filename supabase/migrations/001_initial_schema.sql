-- Tab Command Center — Initial Schema
-- Tables: tabs, tab_meta, sessions, user_settings
-- All tables have RLS enabled with per-user isolation

-- ═══════════════════════════════════════════════════════════════════
-- TABLES
-- ═══════════════════════════════════════════════════════════════════

create table tabs (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) not null,
  title text not null,
  url text not null,
  category text not null default 'dev',
  normalized_url text not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table tab_meta (
  id uuid default gen_random_uuid() primary key,
  tab_id uuid references tabs(id) on delete cascade not null,
  user_id uuid references auth.users(id) not null,
  note text default '',
  status text default 'none' check (status in ('none', 'active', 'review', 'blocked', 'done')),
  completed boolean default false,
  completed_at timestamptz,
  updated_at timestamptz default now()
);

create table sessions (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) not null,
  name text not null,
  description text default '',
  tab_ids uuid[] not null default '{}',
  created_at timestamptz default now()
);

create table user_settings (
  user_id uuid references auth.users(id) primary key,
  stripe_customer_id text,
  subscription_status text default 'free' check (subscription_status in ('free', 'active', 'canceled', 'past_due')),
  tab_limit integer default 50,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ═══════════════════════════════════════════════════════════════════
-- INDEXES
-- ═══════════════════════════════════════════════════════════════════

create index idx_tabs_user_id on tabs(user_id);
create unique index idx_tabs_normalized_url_user on tabs(normalized_url, user_id);
create index idx_tab_meta_tab_id on tab_meta(tab_id);
create index idx_sessions_user_id on sessions(user_id);

-- ═══════════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════════════════════════

-- tabs
alter table tabs enable row level security;

create policy "Users can view their own tabs"
  on tabs for select using (auth.uid() = user_id);

create policy "Users can insert their own tabs"
  on tabs for insert with check (auth.uid() = user_id);

create policy "Users can update their own tabs"
  on tabs for update using (auth.uid() = user_id);

create policy "Users can delete their own tabs"
  on tabs for delete using (auth.uid() = user_id);

-- tab_meta
alter table tab_meta enable row level security;

create policy "Users can view their own tab_meta"
  on tab_meta for select using (auth.uid() = user_id);

create policy "Users can insert their own tab_meta"
  on tab_meta for insert with check (auth.uid() = user_id);

create policy "Users can update their own tab_meta"
  on tab_meta for update using (auth.uid() = user_id);

create policy "Users can delete their own tab_meta"
  on tab_meta for delete using (auth.uid() = user_id);

-- sessions
alter table sessions enable row level security;

create policy "Users can view their own sessions"
  on sessions for select using (auth.uid() = user_id);

create policy "Users can insert their own sessions"
  on sessions for insert with check (auth.uid() = user_id);

create policy "Users can update their own sessions"
  on sessions for update using (auth.uid() = user_id);

create policy "Users can delete their own sessions"
  on sessions for delete using (auth.uid() = user_id);

-- user_settings
alter table user_settings enable row level security;

create policy "Users can view their own settings"
  on user_settings for select using (auth.uid() = user_id);

create policy "Users can insert their own settings"
  on user_settings for insert with check (auth.uid() = user_id);

create policy "Users can update their own settings"
  on user_settings for update using (auth.uid() = user_id);

-- ═══════════════════════════════════════════════════════════════════
-- TRIGGERS: auto-update updated_at
-- ═══════════════════════════════════════════════════════════════════

create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger tabs_updated_at
  before update on tabs
  for each row execute function update_updated_at();

create trigger tab_meta_updated_at
  before update on tab_meta
  for each row execute function update_updated_at();

create trigger user_settings_updated_at
  before update on user_settings
  for each row execute function update_updated_at();

-- ═══════════════════════════════════════════════════════════════════
-- AUTO-CREATE user_settings on signup
-- ═══════════════════════════════════════════════════════════════════

create or replace function create_user_settings()
returns trigger as $$
begin
  insert into public.user_settings (user_id) values (new.id);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function create_user_settings();

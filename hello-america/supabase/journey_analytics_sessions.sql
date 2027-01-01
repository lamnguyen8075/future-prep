-- Paste this in Supabase → SQL → New query → Run.
-- One row per family visit: IP, location, login time, and screen time.

create table if not exists public.journey_analytics_sessions (
  session_id text primary key,
  workspace_id text not null,
  user_id uuid,
  login_at timestamptz,
  started_at timestamptz,
  last_seen_at timestamptz,
  ip text,
  city text,
  region text,
  country text,
  location text,
  screen_time_ms integer not null default 0,
  active_time_ms integer not null default 0,
  updated_at timestamptz
);

create index if not exists journey_analytics_sessions_workspace_idx
  on public.journey_analytics_sessions (workspace_id, started_at desc);

alter table public.journey_analytics_sessions disable row level security;

grant select, insert, update, delete on public.journey_analytics_sessions to anon, authenticated;

notify pgrst, 'reload schema';

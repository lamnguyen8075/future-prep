-- Paste this in Supabase → SQL → New query → Run.
-- Daily grain for family analytics. Scheduler upserts one row per workspace per Chicago date.

create table if not exists public.journey_analytics_daily (
  workspace_id text not null,
  date date not null,
  user_id uuid,
  consent boolean,
  coverage jsonb,
  family jsonb,
  funnel jsonb,
  visible_minutes numeric,
  active_minutes numeric,
  active_proportion numeric,
  active_days integer,
  engaged_sessions integer,
  meaningful_resources integer,
  topics_explored integer,
  cities_explored integer,
  cities_compared integer,
  saved_resources integer,
  progress_outcomes integer,
  search_count integer,
  search_empty_rate numeric,
  events integer not null default 0,
  gaps integer not null default 0,
  rejected integer not null default 0,
  duplicates integer not null default 0,
  calculated_at timestamptz,
  primary key (workspace_id, date)
);

create index if not exists journey_analytics_daily_date_idx
  on public.journey_analytics_daily (date desc);

alter table public.journey_analytics_daily disable row level security;

grant select, insert, update, delete on public.journey_analytics_daily to anon, authenticated;

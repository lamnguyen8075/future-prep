-- Paste this in Supabase → SQL → New query → Run.
-- Same analytics log as Mongo: workspace (consent, clocks, events[]), event rows, profile snapshot.

drop table if exists public.journey_analytics_consent;
drop table if exists public.journey_analytics_events;
drop table if exists public.journey_analytics_workspaces;
drop table if exists public.journey_analytics_profiles;

create table if not exists public.journey_analytics_workspaces (
  workspace_id text primary key,
  user_id uuid,
  consent boolean not null default false,
  consent_version int,
  consent_updated_at timestamptz,
  clocks jsonb not null default '{}'::jsonb,
  events jsonb not null default '[]'::jsonb,
  rejected integer not null default 0,
  duplicates integer not null default 0,
  config_version int,
  updated_at timestamptz
);

create table if not exists public.journey_analytics_events (
  event_id text primary key,
  event_name text not null,
  workspace_id text not null,
  occurred_at text,
  received_at text,
  visit_id text,
  view_id text,
  clock_id text,
  seq integer,
  payload jsonb not null
);

create table if not exists public.journey_analytics_profiles (
  workspace_id text primary key,
  user_id uuid,
  consent boolean,
  metrics jsonb,
  coverage jsonb,
  quiz_count integer not null default 0,
  updated_at timestamptz
);

create index if not exists journey_analytics_events_workspace_idx
  on public.journey_analytics_events (workspace_id, occurred_at desc);

alter table public.journey_analytics_workspaces disable row level security;
alter table public.journey_analytics_events disable row level security;
alter table public.journey_analytics_profiles disable row level security;

grant select, insert, update, delete on public.journey_analytics_workspaces to anon, authenticated;
grant select, insert, update, delete on public.journey_analytics_events to anon, authenticated;
grant select, insert, update, delete on public.journey_analytics_profiles to anon, authenticated;

-- Tie every family account to analytics. Workspace id is journey:{user.id}, not the login name.
insert into public.journey_analytics_workspaces (
  workspace_id, user_id, consent, consent_version, consent_updated_at,
  clocks, events, rejected, duplicates, updated_at
)
select
  'journey:' || id::text,
  id,
  true,
  1,
  now(),
  '{}'::jsonb,
  '[]'::jsonb,
  0,
  0,
  now()
from public.journey_users
where role = 'family'
on conflict (workspace_id) do update
set
  user_id = excluded.user_id,
  consent = true;

insert into public.journey_analytics_profiles (
  workspace_id, user_id, consent, quiz_count, updated_at
)
select
  'journey:' || id::text,
  id,
  true,
  0,
  now()
from public.journey_users
where role = 'family'
on conflict (workspace_id) do update
set
  user_id = excluded.user_id,
  consent = true;

-- Paste this in Supabase → SQL → New query → Run.
-- Then restart the project: Dashboard → Project Settings → General → Restart project.
-- The SQL editor can work while the Data API is stuck; GitHub Pages needs the Data API.

update public.journey_users set password = 'tuanle' where username = 'tuanle';
update public.journey_users set password = 'lanle' where username in ('lanle', 'lan');
update public.journey_users
set username = lower(split_part(username, '@', 1))
where username like '%@%';

alter table public.journey_users disable row level security;
grant select, insert, update, delete on public.journey_users to anon, authenticated;

create table if not exists public.journey_quiz_questions (
  id text primary key,
  user_id uuid,
  workspace_id text,
  prompt text not null,
  options jsonb not null default '[]'::jsonb,
  topic text,
  type text,
  dimension text,
  source text,
  context jsonb,
  created_at timestamptz
);

create table if not exists public.journey_quiz_answers (
  id text primary key,
  question_id text not null unique,
  user_id uuid,
  workspace_id text,
  choice_index integer not null,
  choice_label text,
  created_at timestamptz
);

create index if not exists journey_quiz_questions_user_idx
  on public.journey_quiz_questions (user_id, created_at desc);
create index if not exists journey_quiz_answers_user_idx
  on public.journey_quiz_answers (user_id, created_at desc);

alter table public.journey_quiz_questions disable row level security;
alter table public.journey_quiz_answers disable row level security;
grant select, insert, update, delete on public.journey_quiz_questions to anon, authenticated;
grant select, insert, update, delete on public.journey_quiz_answers to anon, authenticated;

alter table public.journey_analytics_workspaces disable row level security;
alter table public.journey_analytics_events disable row level security;
alter table public.journey_analytics_profiles disable row level security;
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
alter table public.journey_analytics_daily disable row level security;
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

grant select, insert, update, delete on public.journey_analytics_workspaces to anon, authenticated;
grant select, insert, update, delete on public.journey_analytics_events to anon, authenticated;
grant select, insert, update, delete on public.journey_analytics_profiles to anon, authenticated;
grant select, insert, update, delete on public.journey_analytics_daily to anon, authenticated;
grant select, insert, update, delete on public.journey_analytics_sessions to anon, authenticated;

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

notify pgrst, 'reload schema';

select id, username, password, name, role
from public.journey_users
order by username;

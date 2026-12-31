-- Paste this in Supabase → SQL → New query → Run.
-- Family quiz questions and answers for GitHub Pages (same shape as local/Mongo quiz).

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

notify pgrst, 'reload schema';

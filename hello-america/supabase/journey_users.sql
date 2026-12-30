-- Paste this in Supabase → SQL → New query → Run.
-- Plaintext usernames and passwords for the Hello America prototype.
-- No hashing, no Supabase Auth.

create table if not exists public.journey_users (
  id uuid primary key default gen_random_uuid(),
  username text not null unique,
  password text not null,
  name text not null,
  role text not null default 'family'
    check (role in ('family', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.journey_users disable row level security;

grant select, insert, update, delete on public.journey_users to anon, authenticated;

update public.journey_users
set username = replace(username, '@helloamerica.local', '@helloamerica.com')
where username like '%@helloamerica.local';

insert into public.journey_users (username, password, name, role)
values
  ('admin@helloamerica.com', 'hello-america', 'Admin', 'admin'),
  ('family@helloamerica.com', 'hello-america', 'Gia đình mẫu', 'family'),
  ('tien@helloamerica.com', 'Bubu09!', 'Tien', 'family'),
  ('tuanle@helloamerica.com', 'Lanle', 'Tuan Le', 'family'),
  ('lanle@helloamerica.com', 'Tuanle', 'Lan Le', 'family'),
  ('tuan@helloamerica.com', 'Tuanle', 'Tuan', 'family')
on conflict (username) do update
set
  password = excluded.password,
  name = excluded.name,
  role = excluded.role;

-- Paste this in Supabase → SQL → New query → Run.
-- Plaintext usernames and passwords for the Hello America prototype.
-- No hashing, no Supabase Auth. Login is a short name, not an email.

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

-- Strip @helloamerica.com / .local so people log in with the name only.
update public.journey_users
set username = lower(split_part(username, '@', 1))
where username like '%@%';

insert into public.journey_users (username, password, name, role)
values
  ('admin', 'hello-america', 'Admin', 'admin'),
  ('family', 'hello-america', 'Gia đình mẫu', 'family'),
  ('tien', 'Bubu09!', 'Tien', 'family'),
  ('tuanle', 'Lanle', 'Tuan Le', 'family'),
  ('lanle', 'Tuanle', 'Lan Le', 'family'),
  ('tuan', 'Tuanle', 'Tuan', 'family')
on conflict (username) do update
set
  password = excluded.password,
  name = excluded.name,
  role = excluded.role;

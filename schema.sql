create table if not exists members (
  id serial primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  created_at timestamptz default now()
);
create table if not exists events (
  id serial primary key,
  title text not null,
  day date not null,
  place text not null,
  description text not null
);

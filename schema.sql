-- Idempotent : appliqué automatiquement au premier accès à la base.
create table if not exists members (
  id serial primary key,
  name text not null,
  email text not null unique,
  password_hash text not null,
  created_at timestamptz default now()
);
-- Les comptes créés avant ces colonnes restent actifs ; les nouveaux attendent une validation.
alter table members add column if not exists status text not null default 'active';
alter table members alter column status set default 'pending';
alter table members add column if not exists role text not null default 'member';
alter table members add column if not exists session_version integer not null default 1;

create table if not exists events (
  id serial primary key,
  title text not null,
  day date not null,
  place text not null,
  description text not null
);
alter table events add column if not exists image_data bytea;
alter table events add column if not exists image_type text;

create table if not exists registrations (
  id serial primary key,
  event_id integer not null references events(id) on delete cascade,
  name text not null,
  email text not null,
  created_at timestamptz default now(),
  unique (event_id, email)
);
create table if not exists actions (
  id serial primary key,
  title text not null,
  place text not null,
  figure text not null default '',
  unit text not null default '',
  description text not null default '',
  url text not null default '',
  image text not null default '',
  image_data bytea,
  image_type text
);
create table if not exists messages (
  id serial primary key,
  name text not null,
  email text not null,
  subject text not null,
  body text not null,
  is_read boolean not null default false,
  created_at timestamptz default now()
);
create table if not exists rate_limits (
  key text primary key,
  hits integer not null,
  reset_at timestamptz not null
);
create table if not exists meta (key text primary key);
-- Coordonnées modifiables depuis l'espace membres.
create table if not exists settings (key text primary key, value text not null);

-- Actions d'origine du club, insérées une seule fois (la plus récente en dernier).
with first_run as (
  insert into meta (key) values ('actions-seeded') on conflict do nothing returning key
)
insert into actions (title, place, figure, unit, description, url, image)
select v.* from first_run, (values
  ('Clean Up', 'Plage de La Marsa', '', '', '', 'https://www.instagram.com/share/GFKiHfvLS', 'cleanup.png'),
  ('Couffin de Ramadan', 'Zaghouan', '900', 'familles', 'Une action qui a apporté du bonheur à 900 familles pendant le mois sacré de Ramadan.', 'https://www.instagram.com/share/DtVgJjMj3', 'couffin.png'),
  ('Rentrée Scolaire', 'Grombalia', '713', 'cartables offerts', 'En collaboration avec l''Interact Club Tunis Golden Eagles, pour offrir aux enfants une rentrée dans les meilleures conditions.', 'https://www.instagram.com/share/FToUJcJQ0', 'rentree.png'),
  ('Marathon Run For Pink', 'Lac 1', '1000', 'participants', 'En collaboration avec l''Interact Golfe Carthage et l''Interact Club Maxula Prates. Tous les bénéfices ont été reversés au financement des opérations de femmes atteintes du cancer du sein.', 'https://www.instagram.com/share/GCuqATjLy', 'marathon.jpg')
) as v;

-- Fiche de chaque membre, remplie par les administrateurs.
alter table members add column if not exists post text not null default '';
alter table members add column if not exists is_active boolean not null default true;
alter table members add column if not exists commissions text[] not null default '{}';
create table if not exists member_entries (
  id serial primary key,
  member_id integer not null references members(id) on delete cascade,
  kind text not null check (kind in ('action', 'formation')),
  title text not null,
  day date
);
create index if not exists member_entries_member on member_entries (member_id);
create table if not exists tasks (
  id serial primary key,
  commission text not null,
  title text not null,
  deadline date not null,
  done boolean not null default false
);

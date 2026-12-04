-- The King's Run : schéma PostgreSQL (Supabase, Neon, ou tout autre Postgres)
-- Équivalent des tables MySQL de la version PHP : user, level, recordlevel, recordrun.
-- À exécuter une seule fois (ex. Supabase > SQL Editor > New query > Run).

create table if not exists users (
  id                  serial primary key,
  username            varchar(255) not null unique,
  password            varchar(255) not null,          -- hash bcrypt (compatible avec password_hash() de PHP)
  max_level_cleared   integer not null default 0
);

create table if not exists level (
  id           integer primary key,                   -- = numéro du niveau (writePB faisait "WHERE level.id = currentLevel")
  level        integer not null unique,
  nb_diamonds  integer not null default 5
);

create table if not exists recordlevel (
  id             serial primary key,
  author         integer not null references users(id) on delete cascade,
  level_cleared  integer not null,
  time           integer not null,                     -- format MMSSCC (ex: 12345 = 01:23:45)
  nb_diamonds    integer not null,
  nb_deaths      integer not null,
  nb_hits        integer not null,
  date           timestamptz not null default now()
);

create table if not exists recordrun (
  id                  serial primary key,
  author              integer not null references users(id) on delete cascade,
  nb_levels_cleared   integer not null,
  time                integer not null,
  nb_diamonds         integer not null,
  nb_deaths           integer not null,
  nb_hits             integer not null,
  date                timestamptz not null default now()
);

create index if not exists recordlevel_level_author on recordlevel (level_cleared, author);
create index if not exists recordrun_author on recordrun (author);

-- Niveaux : 5 diamants dans chacun des niveaux 1 à 7, aucun dans le niveau 8 (niveau final).
-- Si ta base d'origine n'affichait que 7 niveaux dans la sélection, supprime la ligne du niveau 8.
insert into level (id, level, nb_diamonds) values
  (1, 1, 5), (2, 2, 5), (3, 3, 5), (4, 4, 5),
  (5, 5, 5), (6, 6, 5), (7, 7, 5), (8, 8, 0)
on conflict (id) do nothing;

-- Sécurité Supabase : l'accès aux données passe uniquement par les fonctions /api (connexion serveur).
-- On active RLS sans aucune policy pour que la clé publique "anon" de Supabase ne puisse rien lire ni écrire.
alter table users       enable row level security;
alter table level       enable row level security;
alter table recordlevel enable row level security;
alter table recordrun   enable row level security;

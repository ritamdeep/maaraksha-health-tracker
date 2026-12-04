-- MaaRaksha Database Schema
-- Keep in sync with CONTEXT.md. Announce any schema changes to the team first.

create extension if not exists "pgcrypto";

create table if not exists mothers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  village text not null,
  age integer not null,
  weeks_pregnant integer not null,
  asha_id text not null,
  phone text,
  asha_phone text,
  created_at timestamptz not null default now()
);

create table if not exists checkups (
  id uuid primary key default gen_random_uuid(),
  mother_id uuid not null references mothers(id) on delete cascade,
  answers jsonb not null default '{}'::jsonb,
  risk text not null check (risk in ('green', 'yellow', 'red')),
  reason text not null,
  created_at timestamptz not null default now()
);

create table if not exists readings (
  id uuid primary key default gen_random_uuid(),
  mother_id uuid not null references mothers(id) on delete cascade,
  pulse integer,
  spo2 numeric(5, 2),
  temp numeric(4, 2),
  motion real,
  created_at timestamptz not null default now()
);

create table if not exists alerts (
  id uuid primary key default gen_random_uuid(),
  mother_id uuid not null references mothers(id) on delete cascade,
  type text not null check (type in ('soft', 'hard')),
  status text not null default 'new' check (status in ('new', 'asha_responded', 'escalated', 'resolved')),
  created_at timestamptz not null default now(),
  responded_at timestamptz
);

create table if not exists referrals (
  id uuid primary key default gen_random_uuid(),
  mother_id uuid not null references mothers(id) on delete cascade,
  status text not null default 'referred' check (status in ('referred', 'reached', 'treated')),
  created_at timestamptz not null default now()
);

create index if not exists idx_checkups_mother_id on checkups(mother_id);
create index if not exists idx_readings_mother_id on readings(mother_id);
create index if not exists idx_alerts_mother_id on alerts(mother_id);
create index if not exists idx_referrals_mother_id on referrals(mother_id);

-- TODO: Enable Row Level Security (RLS) and add role-based policies for ASHA workers, mothers, and PHC staff.

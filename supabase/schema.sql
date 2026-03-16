create extension if not exists pgcrypto;

create table if not exists public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique,
  created_at timestamptz not null default now()
);

create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  serial_number text unique,
  device_type text not null default 'hologram_fan',
  status text not null default 'offline',
  current_version text,
  notes text,
  last_seen_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.animation_packs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  name text not null,
  version text not null default '1.0.0',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists public.system_states (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  label text not null
);

create table if not exists public.state_mappings (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  state_code text not null,
  animation_file text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid references public.organizations(id) on delete cascade,
  action_type text not null,
  entity_type text not null,
  entity_id uuid,
  details_json jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

insert into public.system_states (code, label) values
('idle', 'Idle'),
('listening', 'Listening'),
('thinking', 'Thinking'),
('speaking', 'Speaking'),
('alert', 'Alert'),
('offline', 'Offline')
on conflict (code) do nothing;

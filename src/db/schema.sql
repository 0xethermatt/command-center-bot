create extension if not exists pgcrypto;

create table if not exists public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id text not null,
  guild_id text,
  channel_id text,
  content text not null check (length(trim(content)) > 0),
  created_at timestamptz not null default now()
);

create index if not exists memories_user_created_at_idx
  on public.memories (user_id, created_at desc);

create index if not exists memories_guild_created_at_idx
  on public.memories (guild_id, created_at desc);

create table if not exists public.agent_runs (
  id uuid primary key default gen_random_uuid(),
  command text not null,
  user_id text not null,
  guild_id text,
  channel_id text,
  input text not null,
  output text,
  model text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists agent_runs_user_created_at_idx
  on public.agent_runs (user_id, created_at desc);

create index if not exists agent_runs_command_created_at_idx
  on public.agent_runs (command, created_at desc);

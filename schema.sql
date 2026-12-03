-- Run this once in your Supabase project's SQL Editor.
-- Safe to re-run: existing website enquiry tables receive the management fields too.
create table if not exists public.enquiries (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 254),
  company text not null default '' check (char_length(company) <= 120),
  workflow text not null check (char_length(workflow) between 1 and 2000),
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'consultation_booked', 'qualified', 'closed')),
  internal_notes text not null default '',
  contacted_at timestamptz,
  consultation_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.enquiries add column if not exists source text not null default 'website';
alter table public.enquiries add column if not exists status text not null default 'new' check (status in ('new', 'contacted', 'consultation_booked', 'qualified', 'closed'));
alter table public.enquiries add column if not exists internal_notes text not null default '';
alter table public.enquiries add column if not exists contacted_at timestamptz;
alter table public.enquiries add column if not exists consultation_at timestamptz;

-- Only the server-side function can write. No public visitor read/write policies.
alter table public.enquiries enable row level security;
revoke all on table public.enquiries from anon, authenticated;
grant all on table public.enquiries to service_role;
revoke all on sequence public.enquiries_id_seq from anon, authenticated;
grant usage, select on sequence public.enquiries_id_seq to service_role;

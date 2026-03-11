-- ─────────────────────────────────────────────────────────────────
-- AUTOPSY · Supabase Schema
-- Run this in your Supabase SQL editor
-- ─────────────────────────────────────────────────────────────────

-- Users table (mirrors Supabase auth.users with extra fields)
create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  github_username text unique not null,
  github_access_token text,
  email text,
  plan text not null default 'free',          -- 'free' | 'pro'
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  pr_reviews_this_month int not null default 0,
  billing_cycle_start timestamptz default now(),
  created_at timestamptz default now()
);

alter table public.users enable row level security;

create policy "Users can read own row"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update own row"
  on public.users for update
  using (auth.uid() = id);

-- PR Reviews table (audit log of every review run)
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade not null,
  repo_full_name text not null,        -- e.g. "acme/api"
  pr_number int not null,
  pr_title text,
  pr_author text,
  diff_size_lines int,
  review_markdown text,                -- full GPT output stored here
  severity text,                       -- 'clean' | 'minor' | 'major' | 'critical'
  issues_found int default 0,
  tokens_used int,
  cost_usd numeric(10,6),
  posted_to_github boolean default false,
  created_at timestamptz default now()
);

alter table public.reviews enable row level security;

create policy "Users can read own reviews"
  on public.reviews for select
  using (auth.uid() = user_id);

-- Installations table (GitHub App installs per org/repo)
create table public.installations (
  id bigint primary key,               -- GitHub installation_id
  user_id uuid references public.users(id),
  account_login text not null,         -- org or user login
  account_type text,                   -- 'User' | 'Organization'
  installed_at timestamptz default now(),
  suspended_at timestamptz
);

-- ─── Helpers ──────────────────────────────────────────────────────

-- Reset monthly usage counts (call via pg_cron or Supabase edge function)
create or replace function reset_monthly_usage()
returns void language plpgsql as $$
begin
  update public.users
  set pr_reviews_this_month = 0,
      billing_cycle_start = now()
  where billing_cycle_start < now() - interval '1 month';
end;
$$;

-- Increment review count for a user
create or replace function increment_review_count(uid uuid)
returns void language plpgsql security definer as $$
begin
  update public.users
  set pr_reviews_this_month = pr_reviews_this_month + 1
  where id = uid;
end;
$$;

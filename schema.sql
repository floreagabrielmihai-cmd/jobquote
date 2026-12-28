-- JobQuote initial schema for Supabase (PostgreSQL)
create extension if not exists pgcrypto;

create type public.estimate_status as enum ('draft','sent','accepted','declined','expired');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  business_name text,
  full_name text,
  email text,
  phone text,
  country_code text default 'US',
  default_currency char(3) default 'USD',
  logo_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  email text,
  phone text,
  address text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index customers_owner_idx on public.customers(owner_id);

create table public.estimates (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete set null,
  estimate_number text not null,
  title text not null,
  status public.estimate_status not null default 'draft',
  currency char(3) not null default 'USD',
  issue_date date not null default current_date,
  valid_until date,
  notes text,
  terms text,
  discount numeric(12,2) not null default 0 check (discount >= 0),
  tax_rate numeric(5,2) not null default 0 check (tax_rate >= 0 and tax_rate <= 100),
  subtotal numeric(12,2) not null default 0,
  tax_total numeric(12,2) not null default 0,
  total numeric(12,2) not null default 0,
  public_token text unique default encode(gen_random_bytes(24),'hex'),
  sent_at timestamptz,
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(owner_id, estimate_number)
);
create index estimates_owner_created_idx on public.estimates(owner_id, created_at desc);
create index estimates_status_idx on public.estimates(owner_id, status);

create table public.estimate_items (
  id uuid primary key default gen_random_uuid(),
  estimate_id uuid not null references public.estimates(id) on delete cascade,
  description text not null,
  quantity numeric(12,3) not null default 1 check (quantity >= 0),
  unit text not null default 'job',
  unit_price numeric(12,2) not null default 0 check (unit_price >= 0),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);
create index estimate_items_estimate_idx on public.estimate_items(estimate_id, sort_order);

-- Every saved revision is immutable; estimates.current_revision_id points to the latest.
create table public.estimate_revisions (
  id uuid primary key default gen_random_uuid(),
  estimate_id uuid not null references public.estimates(id) on delete cascade,
  revision_number integer not null,
  snapshot jsonb not null,
  created_by uuid not null references public.profiles(id),
  created_at timestamptz not null default now(),
  unique(estimate_id, revision_number)
);
alter table public.estimates add column current_revision_id uuid references public.estimate_revisions(id) on delete set null;

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique references public.profiles(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','pro','business')),
  status text not null default 'active',
  provider text,
  provider_customer_id text,
  provider_subscription_id text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Create a profile row whenever a new auth user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), new.email);
  insert into public.subscriptions(owner_id, plan, status) values (new.id, 'free', 'active');
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- RLS: authenticated users can only access their own business data.
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.estimates enable row level security;
alter table public.estimate_items enable row level security;
alter table public.estimate_revisions enable row level security;
alter table public.subscriptions enable row level security;

create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "customers_owner_all" on public.customers for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "estimates_owner_all" on public.estimates for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "items_owner_all" on public.estimate_items for all using (
  exists(select 1 from public.estimates e where e.id = estimate_id and e.owner_id = auth.uid())
) with check (
  exists(select 1 from public.estimates e where e.id = estimate_id and e.owner_id = auth.uid())
);
create policy "revisions_owner_select" on public.estimate_revisions for select using (
  exists(select 1 from public.estimates e where e.id = estimate_id and e.owner_id = auth.uid())
);
create policy "revisions_owner_insert" on public.estimate_revisions for insert with check (
  created_by = auth.uid() and exists(select 1 from public.estimates e where e.id = estimate_id and e.owner_id = auth.uid())
);
create policy "subscriptions_select_own" on public.subscriptions for select using (auth.uid() = owner_id);

-- Public quote response endpoints should be implemented as server-side RPC/Edge Functions.
-- Never expose the Supabase service-role key in the browser.

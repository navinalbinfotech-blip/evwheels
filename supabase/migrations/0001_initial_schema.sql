create extension if not exists "uuid-ossp";
create extension if not exists pg_trgm;
create extension if not exists postgis;

do $$ begin
  create type user_role as enum ('consumer', 'dealer', 'admin', 'cpo');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type listing_status as enum ('draft', 'pending', 'published', 'archived');
exception when duplicate_object then null;
end $$;

create table if not exists public.cities (
  id uuid primary key default uuid_generate_v4(),
  name varchar(100) not null,
  state varchar(100) not null,
  country varchar(100) not null default 'India',
  latitude numeric(10, 8),
  longitude numeric(11, 8),
  slug varchar(140) unique not null,
  created_at timestamptz not null default now()
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  mobile varchar(15) unique,
  email varchar(255) unique,
  full_name varchar(100),
  city_id uuid references public.cities(id),
  role user_role not null default 'consumer',
  avatar_url text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vehicle_brands (
  id uuid primary key default uuid_generate_v4(),
  name varchar(100) unique not null,
  slug varchar(120) unique not null,
  logo_url text,
  country_of_origin varchar(50),
  website varchar(255),
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.dealers (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id),
  business_name varchar(160) not null,
  gst_number varchar(20),
  city_id uuid references public.cities(id),
  plan varchar(40) not null default 'free',
  is_verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default uuid_generate_v4(),
  brand_id uuid not null references public.vehicle_brands(id),
  dealer_id uuid references public.dealers(id),
  model_name varchar(100) not null,
  variant_name varchar(100),
  slug varchar(200) unique not null,
  category varchar(40) not null,
  status listing_status not null default 'draft',
  ex_showroom_price numeric(12,2) not null,
  battery_kwh numeric(5,2),
  range_arai_km integer,
  range_realworld_km integer,
  top_speed_kmph integer,
  motor_power_kw numeric(6,2),
  ac_charge_time_min integer,
  dc_charge_time_min integer,
  connector_type varchar(50)[],
  colors jsonb not null default '[]'::jsonb,
  features jsonb not null default '{}'::jsonb,
  images text[] not null default '{}',
  fame_subsidy numeric(10,2) not null default 0,
  meta_title varchar(160),
  meta_description varchar(320),
  launch_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists vehicles_status_category_idx on public.vehicles(status, category);
create index if not exists vehicles_slug_idx on public.vehicles(slug);

create table if not exists public.charge_networks (
  id uuid primary key default uuid_generate_v4(),
  name varchar(120) unique not null,
  slug varchar(140) unique not null,
  logo_url text,
  website varchar(255),
  api_endpoint text,
  created_at timestamptz not null default now()
);

create table if not exists public.ev_stations (
  id uuid primary key default uuid_generate_v4(),
  name varchar(200) not null,
  slug varchar(220) unique not null,
  cpo_id uuid references public.charge_networks(id),
  address text not null,
  city_id uuid not null references public.cities(id),
  latitude numeric(10,8) not null,
  longitude numeric(11,8) not null,
  location geography(point,4326) generated always as (st_setsrid(st_makepoint(longitude, latitude), 4326)::geography) stored,
  operating_hours jsonb not null default '{}'::jsonb,
  is_24x7 boolean not null default false,
  amenities text[] not null default '{}',
  photos text[] not null default '{}',
  status varchar(40) not null default 'active',
  is_verified boolean not null default false,
  avg_rating numeric(3,2) not null default 0,
  review_count integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists ev_stations_location_idx on public.ev_stations using gist(location);
create index if not exists ev_stations_city_idx on public.ev_stations(city_id);

create table if not exists public.station_connectors (
  id uuid primary key default uuid_generate_v4(),
  station_id uuid not null references public.ev_stations(id) on delete cascade,
  connector_type varchar(40) not null,
  max_power_kw numeric(6,2) not null,
  total_count integer not null,
  available_count integer,
  tariff_type varchar(40),
  tariff_amount numeric(8,2),
  last_updated timestamptz
);

create table if not exists public.leads (
  id uuid primary key default uuid_generate_v4(),
  vehicle_id uuid references public.vehicles(id),
  dealer_id uuid references public.dealers(id),
  user_name varchar(100) not null,
  mobile varchar(15) not null,
  email varchar(255),
  message text,
  source_url text,
  status varchar(40) not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.vehicles enable row level security;
alter table public.ev_stations enable row level security;
alter table public.leads enable row level security;

create policy "Published vehicles are public"
  on public.vehicles for select
  using (status = 'published');

create policy "Verified active stations are public"
  on public.ev_stations for select
  using (status = 'active');

create policy "Users can read own profile"
  on public.profiles for select
  using (auth.uid() = id);

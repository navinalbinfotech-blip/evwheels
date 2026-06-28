alter table public.dealers
add column if not exists address_line1 text,
add column if not exists address_line2 text,
add column if not exists landmark varchar(160),
add column if not exists latitude numeric(10,8),
add column if not exists longitude numeric(11,8),
add column if not exists contact_name varchar(100),
add column if not exists contact_mobile varchar(15),
add column if not exists contact_email varchar(255),
add column if not exists website varchar(255),
add column if not exists document_url text,
add column if not exists working_hours jsonb not null default '{}'::jsonb;

grant usage on schema public to anon, authenticated;
grant select on public.cities to anon, authenticated;
grant select on public.vehicle_brands to anon, authenticated;
grant select on public.charge_networks to anon, authenticated;
grant select on public.vehicles to anon, authenticated;
grant select on public.ev_stations to anon, authenticated;
grant select on public.station_connectors to anon, authenticated;

insert into public.cities (id, name, state, country, latitude, longitude, slug)
values
  ('11111111-1111-1111-1111-111111111111', 'Bengaluru', 'Karnataka', 'India', 12.971599, 77.594566, 'bangalore'),
  ('11111111-1111-1111-1111-111111111112', 'Chennai', 'Tamil Nadu', 'India', 13.082680, 80.270721, 'chennai'),
  ('11111111-1111-1111-1111-111111111113', 'Hyderabad', 'Telangana', 'India', 17.385044, 78.486671, 'hyderabad')
on conflict (slug) do update
set name = excluded.name,
    state = excluded.state,
    latitude = excluded.latitude,
    longitude = excluded.longitude;

insert into public.vehicle_brands (id, name, slug, country_of_origin, website)
values
  ('22222222-2222-2222-2222-222222222221', 'Tata', 'tata', 'India', 'https://ev.tatamotors.com'),
  ('22222222-2222-2222-2222-222222222222', 'MG', 'mg', 'United Kingdom', 'https://www.mgmotor.co.in'),
  ('22222222-2222-2222-2222-222222222223', 'Ather', 'ather', 'India', 'https://www.atherenergy.com')
on conflict (slug) do update
set name = excluded.name,
    country_of_origin = excluded.country_of_origin,
    website = excluded.website;

insert into public.vehicles (
  id, brand_id, model_name, variant_name, slug, category, status,
  ex_showroom_price, battery_kwh, range_arai_km, range_realworld_km,
  dc_charge_time_min, connector_type, meta_title, meta_description
)
values
  (
    '33333333-3333-3333-3333-333333333331',
    '22222222-2222-2222-2222-222222222221',
    'Nexon EV',
    'Long Range',
    'tata-nexon-ev-long-range',
    'SUV',
    'published',
    1499000,
    40.5,
    465,
    390,
    56,
    array['CCS2', 'Type2'],
    'Tata Nexon EV Long Range Price, Range and Specs',
    'Compare Tata Nexon EV Long Range price, range, battery, charging time and dealer availability.'
  ),
  (
    '33333333-3333-3333-3333-333333333332',
    '22222222-2222-2222-2222-222222222222',
    'ZS EV',
    null,
    'mg-zs-ev',
    'SUV',
    'published',
    1898000,
    50.3,
    461,
    410,
    60,
    array['CCS2', 'Type2'],
    'MG ZS EV Price, Range and Specs',
    'Compare MG ZS EV price, range, battery, charging time and dealer availability.'
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    '22222222-2222-2222-2222-222222222223',
    'Rizta',
    'Z',
    'ather-rizta-z',
    'Scooter',
    'published',
    144999,
    3.7,
    160,
    125,
    null,
    array['Fast AC'],
    'Ather Rizta Z Price, Range and Specs',
    'Compare Ather Rizta Z price, range, battery, charging time and dealer availability.'
  )
on conflict (slug) do update
set ex_showroom_price = excluded.ex_showroom_price,
    battery_kwh = excluded.battery_kwh,
    range_arai_km = excluded.range_arai_km,
    range_realworld_km = excluded.range_realworld_km,
    status = excluded.status,
    updated_at = now();

insert into public.charge_networks (id, name, slug, website)
values
  ('44444444-4444-4444-4444-444444444441', 'Ather Grid', 'ather-grid', 'https://www.atherenergy.com/grid'),
  ('44444444-4444-4444-4444-444444444442', 'Tata Power EZ Charge', 'tata-power-ez-charge', 'https://www.tatapower.com/ezcharge'),
  ('44444444-4444-4444-4444-444444444443', 'ChargeZone', 'chargezone', 'https://www.chargezone.com')
on conflict (slug) do update
set name = excluded.name,
    website = excluded.website;

insert into public.ev_stations (
  id, name, slug, cpo_id, address, city_id, latitude, longitude,
  is_24x7, amenities, status, is_verified
)
values
  (
    '55555555-5555-5555-5555-555555555551',
    'Ather Grid Indiranagar',
    'ather-grid-indiranagar',
    '44444444-4444-4444-4444-444444444441',
    'Indiranagar, Bengaluru, Karnataka',
    '11111111-1111-1111-1111-111111111111',
    12.978369,
    77.640835,
    false,
    array['parking', 'wifi'],
    'active',
    true
  ),
  (
    '55555555-5555-5555-5555-555555555552',
    'Tata Power Koramangala',
    'tata-power-koramangala',
    '44444444-4444-4444-4444-444444444442',
    'Koramangala, Bengaluru, Karnataka',
    '11111111-1111-1111-1111-111111111111',
    12.935193,
    77.624481,
    true,
    array['parking', 'restroom', 'restaurant'],
    'active',
    true
  ),
  (
    '55555555-5555-5555-5555-555555555553',
    'ChargeZone HSR Layout',
    'chargezone-hsr-layout',
    '44444444-4444-4444-4444-444444444443',
    'HSR Layout, Bengaluru, Karnataka',
    '11111111-1111-1111-1111-111111111111',
    12.911623,
    77.638862,
    false,
    array['parking'],
    'active',
    true
  )
on conflict (slug) do update
set address = excluded.address,
    latitude = excluded.latitude,
    longitude = excluded.longitude,
    status = excluded.status,
    is_verified = excluded.is_verified;

insert into public.station_connectors (
  station_id, connector_type, max_power_kw, total_count, available_count, tariff_type, tariff_amount, last_updated
)
values
  ('55555555-5555-5555-5555-555555555551', 'Type2', 7.40, 2, 1, 'free', 0, now()),
  ('55555555-5555-5555-5555-555555555551', 'Fast AC', 12.00, 1, 1, 'free', 0, now()),
  ('55555555-5555-5555-5555-555555555552', 'CCS2', 30.00, 2, 1, 'per_unit', 22, now()),
  ('55555555-5555-5555-5555-555555555552', 'Bharat DC', 15.00, 1, 0, 'per_unit', 20, now()),
  ('55555555-5555-5555-5555-555555555553', 'CCS2', 60.00, 2, 2, 'per_unit', 24, now()),
  ('55555555-5555-5555-5555-555555555553', 'Type2', 7.40, 1, 1, 'per_unit', 18, now())
on conflict do nothing;

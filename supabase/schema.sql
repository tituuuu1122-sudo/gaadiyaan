-- Gaadiyaan schema
-- Run this in the Supabase SQL editor for your project.

create extension if not exists "pgcrypto";

-- ── ENUMS ────────────────────────────────────────────────
do $$ begin
  create type fuel_type as enum ('petrol','diesel','hybrid','electric','cng');
exception when duplicate_object then null; end $$;

do $$ begin
  create type transmission_type as enum ('manual','automatic','cvt');
exception when duplicate_object then null; end $$;

do $$ begin
  create type body_type as enum ('sedan','suv','hatchback','coupe','truck','van','other');
exception when duplicate_object then null; end $$;

do $$ begin
  create type car_status as enum ('available','reserved','sold');
exception when duplicate_object then null; end $$;

-- ── TABLES ───────────────────────────────────────────────
create table if not exists cars (
  id uuid primary key default gen_random_uuid(),
  brand text not null,
  model text not null,
  variant text,
  year int not null,
  price numeric(10,2) not null,        -- in lakhs
  mileage_km int not null default 0,
  fuel_type fuel_type not null default 'petrol',
  transmission transmission_type not null default 'manual',
  body_type body_type not null default 'hatchback',
  color text,
  owners_count int not null default 1,
  registration_number text,            -- admin-only, never selected in public queries
  location_city text,
  description text,
  condition_notes text,
  features jsonb not null default '[]'::jsonb,
  status car_status not null default 'available',
  is_featured boolean not null default false,
  view_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists car_images (
  id uuid primary key default gen_random_uuid(),
  car_id uuid not null references cars(id) on delete cascade,
  image_url text not null,
  sort_order int not null default 0,
  is_primary boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists inquiries (
  id uuid primary key default gen_random_uuid(),
  car_id uuid references cars(id) on delete set null,
  car_label text,
  customer_name text,
  customer_phone text,
  message text,
  created_at timestamptz not null default now()
);

create index if not exists idx_cars_brand on cars(brand);
create index if not exists idx_cars_model on cars(model);
create index if not exists idx_cars_status on cars(status);
create index if not exists idx_cars_price on cars(price);
create index if not exists idx_cars_year on cars(year);
create index if not exists idx_car_images_car_id on car_images(car_id);

create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists trg_cars_updated_at on cars;
create trigger trg_cars_updated_at
before update on cars
for each row execute function set_updated_at();

-- ── ROW LEVEL SECURITY ───────────────────────────────────
alter table cars enable row level security;
alter table car_images enable row level security;
alter table inquiries enable row level security;

create policy "cars_public_read" on cars
  for select using (true);

create policy "cars_admin_write" on cars
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "car_images_public_read" on car_images
  for select using (true);

create policy "car_images_admin_write" on car_images
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "inquiries_public_insert" on inquiries
  for insert with check (true);

create policy "inquiries_admin_read" on inquiries
  for select using (auth.role() = 'authenticated');

-- ── SEED DATA (optional — remove if you want to start empty) ─
insert into cars (brand, model, variant, year, price, mileage_km, fuel_type, transmission, body_type, color, owners_count, location_city, description, condition_notes, features, status, is_featured)
values
('Maruti Suzuki','Swift','ZXi',2021,6.25,32000,'petrol','manual','hatchback','Pearl White',1,'Pune','Single-owner Swift ZXi, always serviced at an authorized Maruti center.','No accident history. Full service records available.','["Touchscreen Infotainment","Alloy Wheels","Reverse Camera","Keyless Entry"]','available',true),
('Hyundai','Creta','SX',2022,13.80,21000,'diesel','automatic','suv','Phantom Black',1,'Bangalore','Top-spec Creta SX automatic. Loaded with features, garage kept.','No accident history. Clean service history.','["Sunroof","Ventilated Seats","Wireless Charging","360 Camera","Cruise Control"]','available',true),
('Tata','Nexon','XZ+',2020,8.10,45000,'petrol','manual','suv','Flame Red',2,'Mumbai','5-star Global NCAP rated Nexon, well maintained.','Minor scratch on rear bumper, repainted. Mechanically sound.','["Sunroof","Cruise Control","Rain-Sensing Wipers","Alloy Wheels"]','available',false),
('Honda','City','VX CVT',2021,11.50,28000,'petrol','automatic','sedan','Modern Steel',1,'Chennai','Smooth CVT automatic City, ideal for highway comfort.','No accidents. All original panels.','["Sunroof","LED Headlamps","Cruise Control","Push Start"]','reserved',false),
('Mahindra','XUV300','W8',2020,9.40,38000,'diesel','manual','suv','Napoli Black',1,'Delhi','Compact SUV with strong diesel performance.','No accident history. Tyres replaced recently.','["Dual Airbags x7","Touchscreen","Rear Camera","Climate Control"]','available',false),
('Toyota','Innova Crysta','GX',2019,16.90,62000,'diesel','manual','van','White',2,'Pune','Family-favorite Innova Crysta, spacious 7-seater.','Fleet-maintained, no major repairs.','["7 Seater","Captain Seats","Rear AC Vents","Alloy Wheels"]','available',true);

insert into car_images (car_id, image_url, sort_order, is_primary)
select id, 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&q=80', 0, true from cars where brand='Maruti Suzuki' and model='Swift';
insert into car_images (car_id, image_url, sort_order, is_primary)
select id, 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200&q=80', 0, true from cars where brand='Hyundai' and model='Creta';
insert into car_images (car_id, image_url, sort_order, is_primary)
select id, 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&q=80', 0, true from cars where brand='Tata' and model='Nexon';
insert into car_images (car_id, image_url, sort_order, is_primary)
select id, 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&q=80', 0, true from cars where brand='Honda' and model='City';
insert into car_images (car_id, image_url, sort_order, is_primary)
select id, 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&q=80', 0, true from cars where brand='Mahindra' and model='XUV300';
insert into car_images (car_id, image_url, sort_order, is_primary)
select id, 'https://images.unsplash.com/photo-1550355191-aa8a80b41353?w=1200&q=80', 0, true from cars where brand='Toyota' and model='Innova Crysta';

-- ── STORAGE (car photo uploads) ──────────────────────────
-- Create the bucket once (safe to re-run).
insert into storage.buckets (id, name, public)
values ('car-images', 'car-images', true)
on conflict (id) do nothing;

-- Anyone can view images (bucket is public), only the authenticated
-- dealer can upload/replace/delete files in it.
create policy "car_images_bucket_public_read" on storage.objects
  for select using (bucket_id = 'car-images');

create policy "car_images_bucket_admin_write" on storage.objects
  for insert with check (bucket_id = 'car-images' and auth.role() = 'authenticated');

create policy "car_images_bucket_admin_update" on storage.objects
  for update using (bucket_id = 'car-images' and auth.role() = 'authenticated');

create policy "car_images_bucket_admin_delete" on storage.objects
  for delete using (bucket_id = 'car-images' and auth.role() = 'authenticated');

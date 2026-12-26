-- ============================================================================
-- RoboOne Indonesia Robotics Academy — Supabase Schema & Seed Data
-- Jalankan file ini di Supabase SQL Editor untuk menginisialisasi database,
-- storage buckets, RLS policies, dan data awal ROBOONE CUP 2027.
-- ============================================================================

-- 1. Site Settings (Profil, Kontak & Rekening Pembayaran)
create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  brand_name text not null default 'RoboOne Indonesia',
  brand_tagline text not null default 'Robotics Academy & Competition Organizer',
  website_url text not null default 'roboonegroup.com',
  whatsapp_display text not null default '0877 9499 2027',
  whatsapp_number text not null default '6287794992027',
  email text not null default 'roboone27@gmail.com',
  address text not null default 'Kelapa Dua Wetan, Ciracas, Jakarta Timur',
  bank_name text not null default 'Bank Jakarta UUS',
  bank_account_number text not null default '72424019862',
  bank_account_holder text not null default 'Maria Ulfa',
  updated_at timestamptz not null default now()
);

-- 2. Competitions / Events Lomba
create table if not exists public.competitions (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  event_date_label text not null,
  start_date date not null,
  end_date date not null,
  location text not null,
  team_size integer not null default 3,
  early_bird_fee integer not null default 200000,
  early_bird_label text not null default 'Pendaftaran Desember 2026',
  early_bird_deadline date not null default '2026-12-31',
  normal_fee integer not null default 300000,
  normal_label text not null default 'Pendaftaran Januari 2027',
  is_active boolean not null default true,
  is_featured boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Competition Categories
create table if not exists public.competition_categories (
  id uuid primary key default gen_random_uuid(),
  competition_id uuid references public.competitions(id) on delete cascade not null,
  level_code text not null check (level_code in ('SD', 'SMP', 'SMA', 'UMUM')),
  level_label text not null,
  name text not null,
  note text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. Kalender Kegiatan
create table if not exists public.events_calendar (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  event_type text not null check (event_type in ('Kompetisi', 'Workshop', 'Ekskul', 'Pendaftaran')),
  start_date date not null,
  end_date date,
  time_label text not null default '08:00 - 16:00 WIB',
  location text not null,
  description text not null default '',
  status text not null default 'Terjadwal' check (status in ('Terjadwal', 'Berlangsung', 'Selesai', 'Dibuka')),
  created_at timestamptz not null default now()
);

-- 5. Galeri Kegiatan
create table if not exists public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (category in ('Kompetisi', 'Ekskul', 'Workshop', 'Karya Siswa')),
  image_url text not null,
  event_date date,
  location text,
  caption text not null default '',
  created_at timestamptz not null default now()
);

-- 6. Data Pendaftaran Tim Lomba
create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  registration_code text unique not null,
  competition_id uuid references public.competitions(id) on delete set null,
  competition_title text not null default 'ROBOONE CUP 2027',
  team_name text not null,
  school_name text not null,
  level_code text not null check (level_code in ('SD', 'SMP', 'SMA', 'UMUM')),
  level_label text not null,
  category_name text not null,
  coach_name text not null,
  whatsapp text not null,
  email text,
  members jsonb not null default '[]'::jsonb,
  pricing_tier text not null check (pricing_tier in ('Early Bird', 'Normal')),
  amount integer not null,
  payment_proof_url text,
  status text not null default 'Menunggu Verifikasi' check (status in ('Menunggu Verifikasi', 'Terverifikasi', 'Ditolak')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.site_settings enable row level security;
alter table public.competitions enable row level security;
alter table public.competition_categories enable row level security;
alter table public.events_calendar enable row level security;
alter table public.gallery_items enable row level security;
alter table public.registrations enable row level security;

-- Public read access for published content
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read competitions" on public.competitions for select using (true);
create policy "Public read categories" on public.competition_categories for select using (true);
create policy "Public read calendar" on public.events_calendar for select using (true);
create policy "Public read gallery" on public.gallery_items for select using (true);

-- Public insert for new team registrations (status locked to Menunggu Verifikasi)
create policy "Public insert registrations" on public.registrations
  for insert with check (status = 'Menunggu Verifikasi');

-- Authenticated admin full access (for admin.roboonegroup.com)
create policy "Admin manage site_settings" on public.site_settings
  for all to authenticated using (true) with check (true);
create policy "Admin manage competitions" on public.competitions
  for all to authenticated using (true) with check (true);
create policy "Admin manage categories" on public.competition_categories
  for all to authenticated using (true) with check (true);
create policy "Admin manage calendar" on public.events_calendar
  for all to authenticated using (true) with check (true);
create policy "Admin manage gallery" on public.gallery_items
  for all to authenticated using (true) with check (true);
create policy "Admin read registrations" on public.registrations
  for select to authenticated using (true);
create policy "Admin update registrations" on public.registrations
  for update to authenticated using (true) with check (true);
create policy "Admin delete registrations" on public.registrations
  for delete to authenticated using (true);

-- ============================================================================
-- Storage Buckets
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('gallery', 'gallery', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('payment-proofs', 'payment-proofs', true)
on conflict (id) do nothing;

create policy "Public view gallery files" on storage.objects
  for select using (bucket_id = 'gallery');
create policy "Admin upload gallery files" on storage.objects
  for insert to authenticated with check (bucket_id = 'gallery');
create policy "Admin delete gallery files" on storage.objects
  for delete to authenticated using (bucket_id = 'gallery');

create policy "Public upload payment proofs" on storage.objects
  for insert with check (bucket_id = 'payment-proofs');
create policy "Admin read payment proofs" on storage.objects
  for select to authenticated using (bucket_id = 'payment-proofs');

-- ============================================================================
-- Seed Data: RoboOne Indonesia & ROBOONE CUP 2027
-- ============================================================================
insert into public.site_settings (
  id, brand_name, brand_tagline, website_url,
  whatsapp_display, whatsapp_number, email, address,
  bank_name, bank_account_number, bank_account_holder
) values (
  1,
  'RoboOne Indonesia',
  'Robotics Academy & Competition Organizer',
  'roboonegroup.com',
  '0877 9499 2027',
  '6287794992027',
  'roboone27@gmail.com',
  'Kelapa Dua Wetan, Ciracas, Jakarta Timur',
  'Bank Jakarta UUS',
  '72424019862',
  'Maria Ulfa'
) on conflict (id) do nothing;

insert into public.competitions (
  slug, title, subtitle, description,
  event_date_label, start_date, end_date, location,
  team_size, early_bird_fee, early_bird_label, early_bird_deadline,
  normal_fee, normal_label, is_active, is_featured
) values (
  'roboone-cup-2027',
  'ROBOONE CUP 2027',
  'Kompetisi Robotik Terbuka SD, SMP, SMA & Umum',
  'Ajang kompetisi robotik tahunan garapan RoboOne Indonesia Robotics Academy untuk menguji kemampuan coding, perakitan mekanik, strategi, dan kerja sama tim di panggung terbuka Mall Cijantung.',
  '29 – 30 Januari 2027',
  '2027-01-29',
  '2027-01-30',
  'Mall Cijantung, Jakarta Timur',
  3,
  200000,
  'Pendaftaran Desember 2026',
  '2026-12-31',
  300000,
  'Pendaftaran Januari 2027',
  true,
  true
) on conflict (slug) do nothing;

-- Seed Categories for ROBOONE CUP 2027
with cup as (select id from public.competitions where slug = 'roboone-cup-2027' limit 1)
insert into public.competition_categories (competition_id, level_code, level_label, name, note, sort_order)
select cup.id, v.level_code, v.level_label, v.name, v.note, v.sort_order
from cup, (values
  ('SD', 'SD/MI (Kelas 4–6)', 'Coding', 'Pemrograman logika & kontrol robot berbasis misi.', 1),
  ('SD', 'SD/MI (Kelas 4–6)', 'Robot Walker', 'Tantangan lintasan untuk robot berkaki.', 2),
  ('SD', 'SD/MI (Kelas 4–6)', 'Soccer', 'Pertandingan sepak bola robot antar tim.', 3),
  ('SMP', 'SMP/MTs', 'Coding', 'Algoritma & otomasi robot pada arena rintangan.', 4),
  ('SMP', 'SMP/MTs', 'Soccer', 'Laga strategi sepak bola robot 3 peserta/tim.', 5),
  ('SMP', 'SMP/MTs', 'Sumo 500gr', 'Duel dorong robot otonom kelas berat 500 gram.', 6),
  ('SMP', 'SMP/MTs', 'Rancang Bangun', 'Presentasi & demo inovasi prototipe robotik.', 7),
  ('SMP', 'SMP/MTs', 'Wifi Car Challenge', 'Kendali cepat & presisi robot mobil berbasis WiFi.', 8),
  ('SMA', 'SMA/MA', 'Line Follower', 'Balap kecepatan & akurasi sensor pengikut garis.', 9),
  ('SMA', 'SMA/MA', 'Sumo 1kg', 'Arena sumo robot kelas 1 kilogram penuh tenaga.', 10),
  ('SMA', 'SMA/MA', 'Soccer 1kg', 'Kompetisi sepak bola robot kelas 1 kilogram.', 11),
  ('SMA', 'SMA/MA', 'Rancang Bangun', 'Karya rekayasa & teknologi tepat guna berbasis mikrokontroler.', 12),
  ('UMUM', 'Umum', 'Robot Tarung', 'Robot disediakan oleh panitia.', 13)
) as v(level_code, level_label, name, note, sort_order)
where not exists (
  select 1 from public.competition_categories cc where cc.competition_id = cup.id
);

-- Seed Kalender Kegiatan
insert into public.events_calendar (title, event_type, start_date, end_date, time_label, location, description, status)
values
  ('Penutupan Early Bird ROBOONE CUP 2027', 'Pendaftaran', '2026-12-31', null, '23:59 WIB', 'roboonegroup.com', 'Batas akhir harga spesial Early Bird Rp 200.000/tim untuk semua kategori lomba.', 'Dibuka'),
  ('Periode Pendaftaran Normal', 'Pendaftaran', '2027-01-01', '2027-01-24', '00:00 - 23:59 WIB', 'roboonegroup.com', 'Pendaftaran tarif normal Rp 300.000/tim melalui website resmi atau konfirmasi WA Admin.', 'Terjadwal'),
  ('Technical Meeting ROBOONE CUP 2027', 'Workshop', '2027-01-25', null, '13:00 - 16:00 WIB', 'Sekretariat RoboOne, Ciracas', 'Pembahasan aturan teknis, dimensi robot, undian bagan, dan sesi tanya jawab pembina.', 'Terjadwal'),
  ('ROBOONE CUP 2027 — Day 1 (Babak Penyisihan)', 'Kompetisi', '2027-01-29', null, '09:00 - 18:00 WIB', 'Mall Cijantung, Jakarta Timur', 'Registrasi ulang, cek spesifikasi robot, pembukaan resmi, dan babak penyisihan seluruh kategori.', 'Terjadwal'),
  ('ROBOONE CUP 2027 — Day 2 (Semifinal & Final)', 'Kompetisi', '2027-01-30', null, '09:00 - 19:00 WIB', 'Mall Cijantung, Jakarta Timur', 'Babak gugur, laga final Robot Tarung, penganugerahan piala juara, dan sertifikat.', 'Terjadwal'),
  ('Open Class Ekskul Robotik Semester Genap', 'Ekskul', '2027-02-08', '2027-02-26', '14:00 - 16:30 WIB', 'Mitra Sekolah SD/SMP/SMA Jakarta Timur', 'Sesi perkenalan ekstrakurikuler dan intrakurikuler robotik untuk sekolah mitra baru.', 'Terjadwal');

-- Seed Galeri Kegiatan
insert into public.gallery_items (title, category, image_url, event_date, location, caption)
values
  ('Atrium Turnamen Robotik Mall', 'Kompetisi', '/images/gallery-mall-event.svg', '2026-08-22', 'Jakarta Timur', 'Suasana meriah kompetisi robotik terbuka di atrium mall bersama puluhan tim pelajar.'),
  ('Kelas Coding & Robot Walker SD', 'Ekskul', '/images/gallery-sd-class.svg', '2026-10-14', 'Kelapa Dua Wetan, Ciracas', 'Peserta kelas 4–6 SD/MI antusias menguji robot berkaki hasil rakitan tim sendiri.'),
  ('Arena Duel Robot Tarung', 'Kompetisi', '/images/cat-combat.svg', '2026-09-05', 'Arena RoboOne', 'Pertarungan seru kategori Umum dengan unit robot tempur yang disediakan panitia.'),
  ('Fine-Tuning Sensor Line Follower', 'Workshop', '/images/cat-line-follower.svg', '2026-11-08', 'Sekretariat RoboOne', 'Sesi kalibrasi array sensor inframerah dan tuning PID bersama mentor RoboOne.'),
  ('Sparring Sumo & Soccer Bot', 'Karya Siswa', '/images/cat-sumo-soccer.svg', '2026-11-21', 'Jakarta Timur', 'Prototipe robot otonom mini sumo dan soccer karya tim SMP/MTs dan SMA/MA.'),
  ('Kolaborasi Tim Menjelang Final', 'Kompetisi', '/images/hero-robotics.svg', '2026-12-03', 'Jakarta Timur', 'Kerja sama 3 peserta dalam satu tim saat debug kode sebelum giliran bertanding.');

# RoboOne Indonesia (`roboonegroup.com`)

Monorepo website resmi **RoboOne Indonesia Robotics Academy** menggunakan **Opsi 1 (Modern Full-Stack: Next.js + TypeScript + Tailwind CSS + Supabase)** yang dirancang untuk **Paket Rp 0 (Cloudflare Pages + Supabase Free)**.

## Struktur Monorepo

```text
c:\RoboOneGroup.com\
├── apps/
│   ├── web/      # Website Publik — roboonegroup.com (port 3000)
│   └── admin/    # CMS Subdomain — admin.roboonegroup.com (port 3001, noindex)
└── supabase/
    └── schema.sql  # Tabel PostgreSQL, RLS, Storage Buckets & seed ROBOONE CUP 2027
```

## Menjalankan Secara Lokal

```bash
# Install semua dependencies monorepo
npm install

# Jalankan website publik (http://localhost:3000)
npm run dev:web

# Jalankan panel admin CMS (http://localhost:3001)
npm run dev:admin
```

> Tanpa file `.env.local`, kedua aplikasi otomatis berjalan dalam **Mode Pratinjau (Seed Data Lokal)** sehingga seluruh halaman, formulir pendaftaran, dan dashboard CMS langsung bisa dicoba.

## Menghubungkan ke Supabase (Gratis)

1. Buat project baru di [Supabase](https://supabase.com).
2. Buka **SQL Editor**, salin dan jalankan seluruh isi file [`supabase/schema.sql`](supabase/schema.sql).
3. Buat akun admin di **Authentication → Users** (email & password untuk login `admin.roboonegroup.com`).
4. Salin `.env.example` menjadi `.env.local` di `apps/web` maupun `apps/admin`, lalu isi:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...
   ```

> **Tips mencegah auto-pause Supabase Free:** Lakukan *ping* ringan setiap 3–5 hari (misalnya via GitHub Actions / cron-job.org) dan backup data pendaftar secara berkala memakai tombol **Export CSV** di panel CMS.

## Deploy Gratis ke Cloudflare Pages (Rp 0)

Hubungkan repositori GitHub ini ke **dua project Cloudflare Pages** yang berbeda:

1. **`roboonegroup.com` (Website Publik)**
   - Root directory: `/`
   - Build command: `npm run build:web`
   - Build output directory: `apps/web/out`
   - Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. **`admin.roboonegroup.com` (CMS Admin)**
   - Root directory: `/`
   - Build command: `npm run build:admin`
   - Build output directory: `apps/admin/out`
   - Environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Disarankan aktifkan **Cloudflare Access (Free)** pada subdomain `admin` untuk lapisan keamanan tambahan sebelum halaman login Supabase Auth.

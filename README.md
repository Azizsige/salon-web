# Web Salon (Paket Basic)

Aplikasi web salon full-stack berbasis Nuxt 4 SSR, Nuxt UI v4, Drizzle ORM, better-auth, dan PostgreSQL (Neon). Seluruh konten halaman publik dapat dikelola dari Panel Admin tanpa mengubah kode, dan permintaan booking pengunjung tersimpan langsung ke database.

## Fitur Paket Basic

- Halaman publik ramah SEO (SSR): hero, tentang salon, daftar layanan dan harga Rupiah per kategori, galeri hasil kerja, profil stylist, testimoni dan tautan Instagram, formulir permintaan booking, jam buka teks, lokasi dengan Google Maps, dan tombol WhatsApp.
- Formulir permintaan booking publik: validasi Zod di client dan server, proteksi rate limit, honeypot anti-spam, dukungan opsional Cloudflare Turnstile, serta kode booking otomatis.
- Panel Admin (`/admin`): login admin via better-auth (tanpa pendaftaran publik), antrean Daftar Booking dengan filter status (`Pending`, `Dikonfirmasi`, `Selesai`, `Batal`) dan tombol konfirmasi WhatsApp siap kirim, serta CRUD layanan, kategori, stylist, galeri, testimoni, dan pengaturan situs.
- Kustomisasi merek: warna utama dan logo diatur dari `salon.config.ts`.
- Fitur Paket Standard (jam operasional terstruktur dan hari libur, cek slot otomatis anti double booking, jadwal per stylist, dan dashboard ringkas) tampil terkunci di menu admin sampai instalasi di-upgrade ke Paket Standard.

## Prasyarat

- Node.js 22 LTS (minimal 22.21) atau Node.js 24 LTS (minimal 24.11)
- `pnpm` (disarankan v10)
- Database PostgreSQL di [Neon](https://neon.tech) (disarankan region Singapura)
- Storage gambar: [ImageKit](https://imagekit.io) (default, tanpa kartu kredit) atau Cloudflare R2 (S3-compatible)

## Setup Lokal

1. Pasang dependensi:

```bash
pnpm install
```

2. Salin berkas contoh environment lalu lengkapi nilainya:

```bash
cp .env.example .env
```

Isi variabel utama di `.env`:

- `NUXT_DATABASE_URL`: connection string Neon **pooled** untuk runtime aplikasi.
- `DATABASE_URL_DIRECT`: connection string Neon **direct (non-pooled)** khusus untuk migrasi Drizzle dan seeder.
- `BETTER_AUTH_SECRET`: string acak minimal 32 karakter (jangan pernah di-commit ke Git).
- `BETTER_AUTH_URL` dan `NUXT_PUBLIC_SITE_URL`: URL aplikasi (contoh `http://localhost:3000` di lokal, atau domain produksi).
- `NUXT_STORAGE_PROVIDER`: pilih `imagekit` atau `r2`, lalu isi kredensial penyedia yang dipilih.
- `NUXT_TURNSTILE_SECRET_KEY` dan `NUXT_PUBLIC_TURNSTILE_SITE_KEY` (opsional): isi jika ingin mengaktifkan verifikasi Cloudflare Turnstile di formulir booking publik.

3. Jalankan migrasi database dan data contoh:

```bash
pnpm db:migrate
pnpm db:seed
```

4. Jalankan server pengembangan:

```bash
pnpm dev
```

Buka `http://localhost:3000` untuk halaman publik dan `http://localhost:3000/admin` untuk Panel Admin.

### Akun Admin Demo

Jika `SEED_ADMIN_EMAIL` dan `SEED_ADMIN_PASSWORD` tidak diubah di `.env`, `pnpm db:seed` membuat akun demo bawaan:

- Email: `admin@salon.local`
- Password: `AdminSalon123!`

Segera ganti email dan password admin melalui environment sebelum dipakai di situs produksi klien. Seluruh data awal (layanan, stylist contoh, testimoni demo, dan booking demo) menggunakan data fiktif tanpa informasi pribadi asli.

## Mengganti Warna, Logo, dan Konten

- **Logo dan warna utama**: ubah `brand.logo` (letakkan berkas di `public/`) dan `brand.primaryColor` (misalnya `pink`, `rose`, `emerald`, `amber`) di `salon.config.ts`, lalu build ulang aplikasi.
- **Konten situs**: masuk ke `/admin` untuk memperbarui nama salon, teks hero, tentang kami, alamat, nomor WhatsApp, tautan Instagram, jam buka teks, layanan, stylist, galeri, dan testimoni.

## Deploy ke Netlify

Repositori ini sudah dilengkapi `netlify.toml` dengan perintah build `pnpm db:migrate && pnpm build` pada Node 24.

1. Hubungkan repositori paket Basic ke situs baru di Netlify.
2. Atur region Netlify Functions ke Singapura agar dekat dengan database Neon Singapura.
3. Masukkan seluruh variabel environment dari `.env.example` di dashboard Netlify (pastikan `NUXT_PUBLIC_SITE_URL` dan `BETTER_AUTH_URL` memakai domain HTTPS produksi).
4. Jalankan deploy. Setelah migrasi selesai, jalankan `pnpm db:seed` satu kali dari lokal mengarah ke `DATABASE_URL_DIRECT` produksi untuk membuat akun admin awal.

Catatan performa Neon: pada paket gratis Neon, compute database tidur otomatis setelah 5 menit tanpa aktivitas. Permintaan pertama setelah situs sepi dapat mengalami jeda beberapa ratus milidetik saat compute bangun.

### Hosting Node.js Lokal atau VPS

Aplikasi ini memerlukan runtime Node.js (bukan static hosting murni). Untuk VPS atau shared hosting dengan fitur "Setup Node.js App":

```bash
pnpm install --frozen-lockfile
pnpm db:migrate
pnpm build
node .output/server/index.mjs
```

## Pengujian dan Pemeriksaan Kualitas

```bash
pnpm lint          # ESLint (termasuk batas impor Basic)
pnpm typecheck     # TypeScript strict via vue-tsc
pnpm test          # Unit test Vitest
pnpm test:e2e      # E2E Playwright (memerlukan database dan server aktif)
```

## Lisensi dan Atribusi

- **Lisensi penggunaan**: satu pembelian atau instalasi berlaku untuk satu klien atau satu bisnis salon. Kode sumber tidak boleh dijual ulang, didistribusikan ulang secara publik, atau dijadikan template jualan ulang tanpa izin tertulis dari pembuat.
- **Atribusi pihak ketiga**: antarmuka admin dan komponen UI dibangun menggunakan [Nuxt UI](https://ui.nuxt.com) berlisensi MIT.

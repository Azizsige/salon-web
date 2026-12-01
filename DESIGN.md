# DESIGN.md — Web Salon

Arah visual proyek Web Salon (Basic & Standard). Dipakai bersama aturan `anti-slop` (mode `DURING`) agar halaman publik terasa seperti brand salon nyata dan admin panel tetap bersih, fungsional, dan cepat dipindai.

## 1. Karakter Visual & Nada
- **Halaman Publik**: Editorial hangat dan bersih (terinspirasi butik salon modern). Ruang napas lega, foto hasil kerja menjadi fokus utama, copy ringkas dalam Bahasa Indonesia natural.
- **Admin Panel**: Utilitarian, kontras tinggi, fokus pada status booking dan aksi cepat (konfirmasi WA, ubah status). Bebas dekorasi berlebih.

## 2. Palet Warna
- **Surface Publik**: Warm ivory/alabaster (`#FAF8F5`) dan putih bersih (`#FFFFFF`), teks utama charcoal (`#1C1917`), teks sekunder stone (`#57534E`), border tipis (`#E7E5E4`).
- **Aksen Brand (Dinamis)**: Diatur di `salon.config.ts` (`primaryColor`, default `rose`/`pink` lewat `app.config.ts` Nuxt UI). Dipakai hemat hanya untuk CTA utama, badge aktif, dan tautan penting.
- **Status Booking (Semantik)**:
  - `pending`: amber
  - `confirmed`: blue / sky
  - `done`: emerald
  - `cancelled`: neutral / red lembut
- **Larangan**: Tidak ada gradasi ungu-biru neon, glow berlebihan, atau dark mode paksaan di landing page.

## 3. Tipografi
- **Heading Publik**: Serif editorial yang elegan (mis. `Cormorant Garamond` atau `Playfair Display`) untuk judul hero dan nama seksi.
- **Body & UI**: Sans-serif bersih dan mudah dibaca (mis. `Plus Jakarta Sans` atau `DM Sans`), termasuk seluruh halaman admin.
- **Angka & Harga**: `tabular-nums` untuk daftar harga Rupiah, jam slot, dan angka statistik dashboard.

## 4. Layout & Komponen
- **Hero**: Asimetris (teks + CTA Booking/WA di satu sisi, foto salon nyata/editorial di sisi lain) — hindari kartu fitur 3 kolom generik berikon bulat seragam.
- **Layanan & Harga**: Daftar bergaya menu salon yang rapi (nama, durasi, harga sejajar kanan), dikelompokkan per kategori.
- **Galeri**: Grid proporsional dengan rasio foto terjaga, caption ringan, dan tag layanan/stylist.
- **Admin Panel**: Memakai komponen resmi Nuxt UI v4 (`UDashboardGroup`, `UDashboardSidebar`, `UDashboardPanel`, `UDashboardNavbar`, `UTable`, `UForm`).

## 5. Foto & Aset
- Gunakan rasio konsisten (`4:5` untuk potret stylist & hasil rambut, `16:10` untuk ruang salon).
- Gambar diunggah terkompresi ke Cloudflare R2 dan dirender via `@nuxt/image`.
- Tidak memakai metrik palsu atau testimoni klise generik di halaman demo.

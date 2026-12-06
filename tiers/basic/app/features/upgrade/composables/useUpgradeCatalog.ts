export interface UpgradeFeatureInfo {
  key: string
  pageTitle: string
  headline: string
  summary: string
  shortSummary: string
  basicTitle: string
  basicNote: string
  standardTitle: string
  standardNote: string
  icon: string
}

const FEATURE_DETAILS: Record<string, Omit<UpgradeFeatureInfo, 'key'>> = {
  businessHours: {
    pageTitle: 'Jam Operasional & Hari Libur',
    headline: 'Atur jam operasional salon dengan lebih fleksibel',
    summary: 'Atur jam buka dan tutup salon per hari, waktu istirahat, serta tanggal libur khusus agar pelanggan hanya dapat melakukan booking pada waktu yang tersedia.',
    shortSummary: 'Atur jam buka per hari, istirahat, dan tanggal libur khusus.',
    basicTitle: 'Jam buka ditulis sebagai teks biasa di Pengaturan Situs.',
    basicNote: 'Pengaturan jadwal belum tersedia secara terstruktur per hari.',
    standardTitle: 'Jadwal operasional tersimpan terstruktur per hari.',
    standardNote: 'Termasuk jam istirahat, hari libur khusus, dan sinkron otomatis ke SEO.',
    icon: 'i-lucide-clock-3',
  },
  slots: {
    pageTitle: 'Cek Slot Kosong Otomatis',
    headline: 'Cegah jadwal bentrok dengan pengecekan slot otomatis',
    summary: 'Pelanggan hanya melihat waktu booking yang benar-benar tersedia sesuai durasi layanan dan jam operasional, dilindungi dari tabrakan jadwal di database.',
    shortSummary: 'Pelanggan melihat waktu booking yang tersedia secara otomatis.',
    basicTitle: 'Pelanggan mengisi tanggal dan jam secara manual saat booking.',
    basicNote: 'Admin memeriksa ketersediaan jadwal satu per satu sebelum konfirmasi.',
    standardTitle: 'Sistem menghitung slot kosong otomatis sesuai durasi layanan.',
    standardNote: 'Menolak bentrok jadwal secara otomatis di level database PostgreSQL.',
    icon: 'i-lucide-calendar-check',
  },
  staffSchedule: {
    pageTitle: 'Jadwal Stylist & Booking per Stylist',
    headline: 'Kelola shift kerja dan booking untuk tiap stylist',
    summary: 'Hubungkan layanan ke stylist yang menguasainya, atur shift kerja rutin per orang, dan biarkan pelanggan memilih stylist favorit saat melakukan booking.',
    shortSummary: 'Kelola shift rutin dan booking berdasarkan stylist pilihan.',
    basicTitle: 'Profil stylist tampil sebagai katalog tim di halaman publik.',
    basicNote: 'Belum tersedia pengaturan jadwal kerja maupun pilih stylist saat booking.',
    standardTitle: 'Pelanggan dapat memilih stylist favorit atau siapa saja yang tersedia.',
    standardNote: 'Ketersediaan slot dihitung akurat berdasarkan shift masing-masing stylist.',
    icon: 'i-lucide-calendar-clock',
  },
  dashboard: {
    pageTitle: 'Dashboard Ringkas',
    headline: 'Pantau ringkasan aktivitas booking salon dalam satu layar',
    summary: 'Lihat statistik booking hari ini, minggu ini, serta layanan yang paling diminati langsung saat membuka Panel Admin tanpa perlu menghitung manual.',
    shortSummary: 'Lihat ringkasan aktivitas dan performa booking salon.',
    basicTitle: 'Halaman awal panel admin langsung menampilkan daftar booking masuk.',
    basicNote: 'Belum tersedia ringkasan angka harian, mingguan, atau layanan terlaris.',
    standardTitle: 'Ringkasan angka operasional nyata dari database di beranda admin.',
    standardNote: 'Membantu memantau jam ramai dan performa layanan salon setiap hari.',
    icon: 'i-lucide-chart-no-axes-column-increasing',
  },
}

export function useUpgradeCatalog() {
  const appConfig = useAppConfig()

  const features = computed<UpgradeFeatureInfo[]>(() =>
    (appConfig.lockedFeatures ?? []).map((item) => {
      const d = FEATURE_DETAILS[item.key]
      return {
        key: item.key,
        pageTitle: d?.pageTitle ?? item.title,
        headline: d?.headline ?? item.title,
        summary: d?.summary ?? 'Fitur tambahan yang tersedia saat paket diupgrade ke Paket Standard.',
        shortSummary: d?.shortSummary ?? 'Tersedia setelah Paket Standard diaktifkan.',
        basicTitle: d?.basicTitle ?? 'Belum tersedia pada Paket Basic.',
        basicNote: d?.basicNote ?? 'Gunakan pengelolaan manual atau upgrade paket.',
        standardTitle: d?.standardTitle ?? 'Aktif penuh setelah Paket Standard dipasang.',
        standardNote: d?.standardNote ?? 'Terintegrasi langsung dengan halaman publik dan panel admin.',
        icon: d?.icon ?? 'i-lucide-lock',
      }
    }),
  )

  return { features }
}

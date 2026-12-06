export const DEFAULT_SITE_SETTINGS = {
  id: 1,
  salonName: 'Kala Hair Studio',
  heroTitle: 'Perawatan rambut tenang untuk rutinitas harian Anda',
  heroSubtitle: 'Potong rambut presisi, pewarnaan dimensi natural, dan perawatan kulit kepala dengan konsultasi personal di Jakarta Selatan.',
  aboutText: 'Kala Hair Studio dirancang sebagai ruang tenang untuk perawatan rambut wanita dan pria. Setiap sesi dimulai dari konsultasi personal mengenai tekstur rambut, bentuk wajah, dan rutinitas penataan harian agar hasilnya tetap rapi jauh setelah Anda keluar dari studio.',
  address: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
  mapsEmbedUrl: 'https://www.google.com/maps?q=Jl.+Kemang+Raya+No.+18,+Jakarta+Selatan&output=embed',
  mapsLinkUrl: 'https://www.google.com/maps/search/?api=1&query=Jl.+Kemang+Raya+No.+18,+Jakarta+Selatan',
  phone: '021-7190018',
  whatsappNumber: '6281234567890',
  instagramUrl: 'https://instagram.com/kalahairstudio',
  openingHoursText: 'Selasa - Minggu, 09.00 - 20.00 WIB (Senin tutup)',
  timezone: 'Asia/Jakarta',
} as const

export const SEED_STAFF = [
  {
    name: 'Stylist 01 (Contoh)',
    roleTitle: 'Senior Hair Stylist',
    bio: 'Fokus pada potongan layer presisi dan penataan natural yang mudah dirawat sehari-hari. Perbarui profil asli tim di Panel Admin.',
    photoObjectKey: null,
    sortOrder: 1,
  },
  {
    name: 'Stylist 02 (Contoh)',
    roleTitle: 'Color Specialist',
    bio: 'Menangani pewarnaan dimensi natural, root melt, dan perawatan kilau rambut berwarna. Perbarui profil asli tim di Panel Admin.',
    photoObjectKey: null,
    sortOrder: 2,
  },
  {
    name: 'Stylist 03 (Contoh)',
    roleTitle: 'Scalp & Treatment Therapist',
    bio: 'Menangani detoks kulit kepala, hair spa keratin, dan pemulihan rambut kering. Perbarui profil asli tim di Panel Admin.',
    photoObjectKey: null,
    sortOrder: 3,
  },
] as const

export const SEED_GALLERY = [
  {
    objectKey: '/images/editorial/gallery-cut.jpg',
    caption: 'Potong layer medium berbingkai lembut dengan blow natural untuk tekstur rambut jatuh rapi.',
    serviceIndex: 0,
    staffIndex: 0,
    sortOrder: 1,
  },
  {
    objectKey: '/images/editorial/gallery-color.jpg',
    caption: 'Balayage dimensi caramel-chestnut dengan transisi akar halus yang tetap terlihat rapi saat tumbuh.',
    serviceIndex: 4,
    staffIndex: 1,
    sortOrder: 2,
  },
  {
    objectKey: '/images/editorial/gallery-treatment.jpg',
    caption: 'Kilau sehat dan permukaan batang rambut lebih lembut setelah sesi Hair Spa Keratin.',
    serviceIndex: 7,
    staffIndex: 2,
    sortOrder: 3,
  },
  {
    objectKey: '/images/editorial/gallery-styling.jpg',
    caption: 'Blow wave bervolume lembut dengan daya tahan rapi untuk acara siang hingga malam.',
    serviceIndex: 2,
    staffIndex: 0,
    sortOrder: 4,
  },
] as const

export const SEED_TESTIMONIALS = [
  {
    customerName: 'Pelanggan Studio (Contoh Data)',
    rating: 5,
    content: 'Ruang penulisan testimoni pelanggan. Ganti teks ini dengan ulasan terverifikasi dari Google Maps atau Instagram melalui Panel Admin.',
    source: 'Contoh Demo',
    isActive: false,
    isFeatured: false,
    sortOrder: 1,
  },
  {
    customerName: 'Pelanggan Studio (Contoh Data)',
    rating: 5,
    content: 'Contoh kutipan ulasan kedua untuk menampilkan ritme tata letak. Perbarui dengan umpan balik pelanggan asli sebelum situs dipublikasikan.',
    source: 'Contoh Demo',
    isActive: false,
    isFeatured: false,
    sortOrder: 2,
  },
] as const

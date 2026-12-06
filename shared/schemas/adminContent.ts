import { z } from 'zod'

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} maksimal ${max} karakter.`)
    .nullable()
    .optional()
    .transform(v => (v && v.length > 0 ? v : null))

const optionalUrl = (label: string) =>
  z
    .string()
    .trim()
    .nullable()
    .optional()
    .transform(v => (v && v.length > 0 ? v : null))
    .refine(
      v => v === null || /^https?:\/\/.+/.test(v),
      `${label} harus diawali http:// atau https://.`,
    )

const optionalUuid = z
  .string()
  .trim()
  .nullable()
  .optional()
  .transform(v => (v && v.length > 0 ? v : null))
  .refine(
    v => v === null || z.string().uuid().safeParse(v).success,
    'Pilihan relasi tidak valid.',
  )

export const galleryItemInputSchema = z.object({
  objectKey: z
    .string({ error: 'Foto wajib diunggah terlebih dahulu.' })
    .trim()
    .min(1, 'Foto wajib diunggah terlebih dahulu.')
    .max(500, 'Kunci gambar terlalu panjang.'),
  caption: optionalText(200, 'Caption'),
  serviceId: optionalUuid,
  staffId: optionalUuid,
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
})

const optionalDate = z
  .string()
  .trim()
  .nullable()
  .optional()
  .transform(v => (v && v.length > 0 ? v : null))
  .refine(v => v === null || /^\d{4}-\d{2}-\d{2}$/.test(v), 'Format tanggal ulasan tidak valid.')

export const testimonialInputSchema = z.object({
  customerName: z.string({ error: 'Nama pelanggan wajib diisi.' }).trim().min(2, 'Nama pelanggan minimal 2 karakter.').max(100, 'Nama pelanggan maksimal 100 karakter.'),
  rating: z.coerce.number({ error: 'Rating wajib dipilih.' }).int().min(1, 'Rating minimal 1.').max(5, 'Rating maksimal 5.').default(5),
  content: z.string({ error: 'Isi testimoni wajib diisi.' }).trim().min(10, 'Isi testimoni minimal 10 karakter.').max(800, 'Isi testimoni maksimal 800 karakter.'),
  source: optionalText(50, 'Sumber testimoni'),
  sourceUrl: optionalUrl('Tautan ulasan asli'),
  reviewedAt: optionalDate,
  serviceId: optionalUuid,
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
})

export const ALLOWED_TIMEZONES = [
  'Asia/Jakarta',
  'Asia/Makassar',
  'Asia/Jayapura',
] as const

export const siteSettingsInputSchema = z.object({
  salonName: z.string().trim().min(2, 'Nama salon minimal 2 karakter.').max(120),
  heroTitle: z.string().trim().min(5, 'Judul hero minimal 5 karakter.').max(160),
  heroSubtitle: z.string().trim().min(10, 'Subjudul hero minimal 10 karakter.').max(500),
  aboutText: z.string().trim().min(10, 'Deskripsi tentang salon minimal 10 karakter.').max(1500),
  address: z.string().trim().min(5, 'Alamat wajib diisi.').max(500),
  mapsEmbedUrl: optionalUrl('URL embed Google Maps'),
  mapsLinkUrl: optionalUrl('Link Google Maps'),
  phone: optionalText(30, 'Nomor telepon'),
  whatsappNumber: z
    .string({ error: 'Nomor WhatsApp wajib diisi.' })
    .trim()
    .min(8, 'Nomor WhatsApp minimal 8 digit.')
    .max(20, 'Nomor WhatsApp maksimal 20 karakter.')
    .regex(/^[0-9+\s-]+$/, 'Nomor WhatsApp hanya boleh angka, spasi, +, atau tanda hubung.'),
  instagramUrl: optionalUrl('Link Instagram'),
  openingHoursText: optionalText(300, 'Jam buka'),
  seoTitle: optionalText(120, 'Judul SEO'),
  seoDescription: optionalText(300, 'Deskripsi SEO'),
  timezone: z.enum(ALLOWED_TIMEZONES).default('Asia/Jakarta'),
})

export type GalleryItemInput = z.infer<typeof galleryItemInputSchema>
export type TestimonialInput = z.infer<typeof testimonialInputSchema>
export type SiteSettingsInput = z.infer<typeof siteSettingsInputSchema>

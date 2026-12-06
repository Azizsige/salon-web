import { z } from 'zod'

const sortOrderOptional = z.coerce
  .number({ error: 'Urutan wajib berupa angka.' })
  .int('Urutan harus bilangan bulat.')
  .min(0, 'Urutan minimal 0.')
  .max(9999, 'Urutan maksimal 9999.')
  .optional()

const optionalTrimmed = (max: number, label: string) =>
  z.string().trim().max(max, `${label} maksimal ${max} karakter.`).nullable().optional().transform(v => (v && v.length > 0 ? v : null))

export const serviceCategoryInputSchema = z.object({
  name: z.string({ error: 'Nama kategori wajib diisi.' }).trim().min(2, 'Nama kategori minimal 2 karakter.').max(100),
  slug: z.string().trim().max(120).regex(/^[a-z0-9-]*$/, 'Slug hanya boleh huruf kecil, angka, dan tanda hubung.').optional().default(''),
  sortOrder: sortOrderOptional,
  isActive: z.boolean().default(true),
})

export const serviceInputSchema = z.object({
  categoryId: z.string({ error: 'Kategori wajib dipilih.' }).uuid('Kategori tidak valid.'),
  name: z.string({ error: 'Nama layanan wajib diisi.' }).trim().min(2, 'Nama layanan minimal 2 karakter.').max(120),
  description: optionalTrimmed(500, 'Deskripsi'),
  priceIdr: z.coerce.number({ error: 'Harga wajib berupa angka.' }).int('Harga harus bilangan bulat dalam Rupiah.').min(0, 'Harga tidak boleh negatif.').max(100_000_000),
  durationMinutes: z.coerce.number({ error: 'Durasi wajib berupa angka.' }).int('Durasi harus bilangan bulat.').min(5, 'Durasi minimal 5 menit.').max(600),
  sortOrder: sortOrderOptional,
  isActive: z.boolean().default(true),
})

export const staffInputSchema = z.object({
  name: z.string({ error: 'Nama stylist wajib diisi.' }).trim().min(2, 'Nama stylist minimal 2 karakter.').max(100),
  roleTitle: z.string({ error: 'Peran stylist wajib diisi.' }).trim().min(2, 'Peran stylist minimal 2 karakter.').max(100),
  bio: optionalTrimmed(600, 'Bio'),
  photoObjectKey: optionalTrimmed(500, 'Kunci foto'),
  sortOrder: sortOrderOptional,
  isActive: z.boolean().default(true),
})

export const reorderIdsSchema = z.object({
  ids: z.array(z.string().uuid('ID urutan tidak valid.')).min(1, 'Daftar urutan tidak boleh kosong.'),
  offset: z.coerce.number().int().min(0).default(0),
})

export type ServiceCategoryInput = z.infer<typeof serviceCategoryInputSchema>
export type ServiceInput = z.infer<typeof serviceInputSchema>
export type StaffInput = z.infer<typeof staffInputSchema>
export type ReorderIdsInput = z.infer<typeof reorderIdsSchema>

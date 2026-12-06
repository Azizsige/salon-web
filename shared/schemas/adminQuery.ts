import { z } from 'zod'

const pageField = z.coerce.number().int().min(1).default(1)
const limitField = z.coerce.number().int().min(1).max(100).default(10)
const searchField = z.string().trim().max(100).optional().default('')
const statusField = z.enum(['all', 'active', 'inactive']).optional().default('all')

export const adminServicesQuerySchema = z.object({
  page: pageField,
  limit: limitField,
  search: searchField,
  categoryId: z.string().trim().optional().default('all'),
  status: statusField,
  sort: z.enum(['urut', 'nama', 'hargaAsc', 'hargaDesc']).optional().default('urut'),
})

export const adminCategoriesQuerySchema = z.object({
  page: pageField,
  limit: limitField,
  search: searchField,
  status: statusField,
  sort: z.enum(['urut', 'nama']).optional().default('urut'),
})

export const adminTestimonialsQuerySchema = z.object({
  page: pageField,
  limit: limitField,
  search: searchField,
  rating: z.enum(['all', '5', '4', '3below', '3', '2', '1']).optional().default('all'),
  source: z.string().trim().max(50).optional().default('all'),
  status: statusField,
  sort: z.enum(['urut', 'terbaru', 'ratingDesc']).optional().default('urut'),
})

export const adminStaffQuerySchema = z.object({
  page: pageField,
  limit: limitField,
  search: searchField,
  status: statusField,
  sort: z.enum(['urut', 'nama']).optional().default('urut'),
})

export const adminGalleryQuerySchema = z.object({
  page: pageField,
  limit: limitField,
  search: searchField,
  status: statusField,
  serviceId: z.string().trim().optional().default('all'),
  staffId: z.string().trim().optional().default('all'),
})

export type AdminServicesQuery = z.infer<typeof adminServicesQuerySchema>
export type AdminCategoriesQuery = z.infer<typeof adminCategoriesQuerySchema>
export type AdminTestimonialsQuery = z.infer<typeof adminTestimonialsQuerySchema>
export type AdminStaffQuery = z.infer<typeof adminStaffQuerySchema>
export type AdminGalleryQuery = z.infer<typeof adminGalleryQuerySchema>

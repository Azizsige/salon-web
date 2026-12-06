import { describe, expect, it } from 'vitest'
import { reorderIdsSchema, serviceCategoryInputSchema, serviceInputSchema, staffInputSchema } from '../../shared/schemas/adminCatalog'
import { galleryItemInputSchema, siteSettingsInputSchema, testimonialInputSchema } from '../../shared/schemas/adminContent'
import { adminCategoriesQuerySchema, adminGalleryQuerySchema, adminServicesQuerySchema, adminStaffQuerySchema, adminTestimonialsQuerySchema } from '../../shared/schemas/adminQuery'
import { isAdminApiPath } from '../../tiers/basic/server/utils/adminGuard'
import { apiOk, apiPaginated } from '../../tiers/basic/server/utils/apiResponse'
import { normalizeWhatsappNumber, slugifyText } from '../../tiers/basic/server/utils/validation'

const VALID_UUID = '123e4567-e89b-42d3-a456-426614174000'

describe('admin catalog, content, and query Zod schemas', () => {
  it('validates category, services, staff, gallery, and testimonials', () => {
    const cat = serviceCategoryInputSchema.parse({ name: 'Haircut & Styling' })
    expect(slugifyText(cat.name)).toBe('haircut-styling')
    expect(serviceInputSchema.safeParse({ categoryId: VALID_UUID, name: 'Cut', priceIdr: -1, durationMinutes: 2 }).success).toBe(false)
    expect(staffInputSchema.parse({ name: 'Rani', roleTitle: 'Senior', bio: ' ', photoObjectKey: '' }).bio).toBeNull()
    expect(galleryItemInputSchema.safeParse({ objectKey: '' }).success).toBe(false)
    expect(testimonialInputSchema.safeParse({ customerName: 'Dina', rating: 6, content: 'Pelayanan sangat bagus sekali.' }).success).toBe(false)
    const tOk = testimonialInputSchema.parse({ customerName: 'Nadia Putri', rating: 5, content: 'Balayage halus dan rapi sekali.', source: 'Google Maps', sourceUrl: 'https://maps.app.goo.gl/x', reviewedAt: '2026-11-28', serviceId: VALID_UUID, isFeatured: true })
    expect(tOk).toMatchObject({ serviceId: VALID_UUID, reviewedAt: '2026-11-28', isFeatured: true })
    expect(testimonialInputSchema.safeParse({ customerName: 'Dina', rating: 5, content: 'Ulasan cukup panjang.', reviewedAt: '28-11-2026' }).success).toBe(false)
  })

  it('validates site settings, reorder payload, and pagination/filter queries', () => {
    const ok = siteSettingsInputSchema.parse({
      salonName: 'Kala Hair Studio',
      heroTitle: 'Perawatan rambut tenang setiap hari',
      heroSubtitle: 'Potong rambut presisi dan pewarnaan natural di Jakarta.',
      aboutText: 'Ruang perawatan rambut dengan konsultasi personal untuk hasil tahan lama.',
      address: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
      whatsappNumber: '0812-3456-7890',
      instagramUrl: 'https://instagram.com/kalahairstudio',
      seoTitle: 'Kala Hair Studio - Salon Rambut Jakarta',
      seoDescription: 'Perawatan rambut dan pewarnaan natural di Kemang.',
      timezone: 'Asia/Jakarta',
    })
    expect(ok.seoTitle).toBe('Kala Hair Studio - Salon Rambut Jakarta')
    expect(normalizeWhatsappNumber(ok.whatsappNumber)).toBe('6281234567890')
    expect(reorderIdsSchema.parse({ ids: [VALID_UUID], offset: 10 }).offset).toBe(10)
    expect(adminServicesQuerySchema.parse({ page: '2', limit: '5', sort: 'hargaAsc' })).toMatchObject({ page: 2, limit: 5, sort: 'hargaAsc' })
    expect(adminCategoriesQuerySchema.parse({ status: 'active' }).status).toBe('active')
    expect(adminTestimonialsQuerySchema.parse({ rating: '3below', source: 'demo', sort: 'ratingDesc' })).toMatchObject({ rating: '3below', source: 'demo', sort: 'ratingDesc' })
    expect(adminStaffQuerySchema.parse({ status: 'active', sort: 'nama' })).toMatchObject({ status: 'active', sort: 'nama' })
    expect(adminGalleryQuerySchema.parse({ status: 'inactive', serviceId: VALID_UUID })).toMatchObject({ status: 'inactive', serviceId: VALID_UUID, staffId: 'all' })
  })

  it('builds standard API response and pagination envelopes', () => {
    const single = apiOk({ id: VALID_UUID }, 'Layanan berhasil ditambahkan.')
    expect(single).toEqual({ success: true, message: 'Layanan berhasil ditambahkan.', data: { id: VALID_UUID } })
    const paged = apiPaginated([1, 2], { page: 2, limit: 5, total: 12 }, { search: 'cut' }, 'Daftar dimuat.', { all: 12, active: 10, inactive: 2 })
    expect(paged.meta.pagination).toEqual({ page: 2, limit: 5, total: 12, totalPages: 3 })
    expect(paged.meta.filters).toEqual({ search: 'cut' })
    expect(paged.meta.counts).toEqual({ all: 12, active: 10, inactive: 2 })
  })
})

describe('admin API path protection coverage', () => {
  it('protects every Phase 4 CRUD and reorder endpoint under /api/admin/**', () => {
    const endpoints = [
      '/api/admin/categories',
      '/api/admin/categories/reorder',
      `/api/admin/categories/${VALID_UUID}`,
      '/api/admin/services',
      '/api/admin/services/reorder',
      `/api/admin/services/${VALID_UUID}`,
      '/api/admin/staff',
      '/api/admin/staff/reorder',
      '/api/admin/gallery',
      '/api/admin/gallery/reorder',
      '/api/admin/testimonials',
      '/api/admin/testimonials/reorder',
      '/api/admin/settings',
    ]
    for (const path of endpoints) expect(isAdminApiPath(path)).toBe(true)
  })
})

import { adminGalleryQuerySchema } from '../../../../../../shared/schemas/adminQuery'
import { useDb } from '../../../db'
import { listAdminGallery } from '../../../services/adminGallery'
import { apiPaginated, parseValidatedQuery } from '../../../utils/apiResponse'

export default defineEventHandler(async (event) => {
  const query = parseValidatedQuery(event, adminGalleryQuerySchema)
  const { items, total, counts } = await listAdminGallery(useDb(), useRuntimeConfig(), query)
  return apiPaginated(
    items,
    { page: query.page, limit: query.limit, total },
    {
      search: query.search,
      status: query.status,
      serviceId: query.serviceId === 'all' ? null : query.serviceId,
      staffId: query.staffId === 'all' ? null : query.staffId,
    },
    'Daftar galeri berhasil dimuat.',
    counts,
  )
})

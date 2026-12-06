import { adminTestimonialsQuerySchema } from '../../../../../../shared/schemas/adminQuery'
import { useDb } from '../../../db'
import { listAdminTestimonials } from '../../../services/adminTestimonials'
import { apiPaginated, parseValidatedQuery } from '../../../utils/apiResponse'

export default defineEventHandler(async (event) => {
  const query = parseValidatedQuery(event, adminTestimonialsQuerySchema)
  const { items, total, counts, summary } = await listAdminTestimonials(useDb(), query)
  return apiPaginated(
    items,
    { page: query.page, limit: query.limit, total },
    {
      search: query.search,
      rating: query.rating === 'all' ? null : query.rating,
      source: query.source === 'all' ? null : query.source,
      status: query.status,
      sort: query.sort,
    },
    'Daftar testimoni berhasil dimuat.',
    counts,
    summary,
  )
})

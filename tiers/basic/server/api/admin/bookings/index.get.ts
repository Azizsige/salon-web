import { adminBookingsQuerySchema } from '../../../../../../shared/schemas/booking'
import { listAdminBookings } from '../../../services/adminBookings'
import { parseValidatedQuery } from '../../../utils/apiResponse'

export default defineEventHandler(async (event) => {
  const query = parseValidatedQuery(event, adminBookingsQuerySchema)
  const { items, total, bookingCounts, salon } = await listAdminBookings(query)
  const totalPages = Math.max(1, Math.ceil(total / query.limit))

  return {
    success: true as const,
    message: 'Daftar booking berhasil dimuat.',
    data: items,
    meta: {
      pagination: { page: query.page, limit: query.limit, total, totalPages },
      filters: {
        search: query.search,
        status: query.status,
        date: query.date || null,
        sort: query.sort,
      },
      bookingCounts,
      salon,
    },
  }
})

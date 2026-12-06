import { adminServicesQuerySchema } from '../../../../../../shared/schemas/adminQuery'
import { useDb } from '../../../db'
import { listAdminServices } from '../../../services/adminServices'
import { apiPaginated, parseValidatedQuery } from '../../../utils/apiResponse'

export default defineEventHandler(async (event) => {
  const query = parseValidatedQuery(event, adminServicesQuerySchema)
  const { items, total } = await listAdminServices(useDb(), query)
  return apiPaginated(
    items,
    { page: query.page, limit: query.limit, total },
    { search: query.search, categoryId: query.categoryId === 'all' ? null : query.categoryId, status: query.status, sort: query.sort },
    'Daftar layanan berhasil dimuat.',
  )
})

import { adminCategoriesQuerySchema } from '../../../../../../shared/schemas/adminQuery'
import { useDb } from '../../../db'
import { listAdminCategories } from '../../../services/adminCategories'
import { apiPaginated, parseValidatedQuery } from '../../../utils/apiResponse'

export default defineEventHandler(async (event) => {
  const query = parseValidatedQuery(event, adminCategoriesQuerySchema)
  const { items, total } = await listAdminCategories(useDb(), query)
  return apiPaginated(
    items,
    { page: query.page, limit: query.limit, total },
    { search: query.search, status: query.status, sort: query.sort },
    'Daftar kategori berhasil dimuat.',
  )
})

import { adminStaffQuerySchema } from '../../../../../../shared/schemas/adminQuery'
import { useDb } from '../../../db'
import { listAdminStaff } from '../../../services/adminStaff'
import { apiPaginated, parseValidatedQuery } from '../../../utils/apiResponse'

export default defineEventHandler(async (event) => {
  const query = parseValidatedQuery(event, adminStaffQuerySchema)
  const { items, total } = await listAdminStaff(useDb(), useRuntimeConfig(), query)
  return apiPaginated(
    items,
    { page: query.page, limit: query.limit, total },
    { search: query.search, status: query.status, sort: query.sort },
    'Daftar stylist berhasil dimuat.',
  )
})

import { useDb } from '../../../db'
import { deleteAdminCategory } from '../../../services/adminCategories'
import { apiOk } from '../../../utils/apiResponse'
import { requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const deleted = await deleteAdminCategory(useDb(), id)
  return apiOk(deleted, 'Kategori berhasil dihapus permanen.')
})

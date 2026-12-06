import { useDb } from '../../../db'
import { deleteAdminService } from '../../../services/adminServices'
import { apiOk } from '../../../utils/apiResponse'
import { requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const deleted = await deleteAdminService(useDb(), id)
  return apiOk(deleted, 'Layanan berhasil dihapus permanen.')
})

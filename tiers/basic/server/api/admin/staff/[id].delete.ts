import { useDb } from '../../../db'
import { deleteAdminStaff } from '../../../services/adminStaff'
import { apiOk } from '../../../utils/apiResponse'
import { requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const deleted = await deleteAdminStaff(useDb(), id)
  return apiOk(deleted, 'Stylist berhasil dihapus permanen.')
})

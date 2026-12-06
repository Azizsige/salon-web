import { useDb } from '../../../db'
import { deleteAdminTestimonial } from '../../../services/adminTestimonials'
import { apiOk } from '../../../utils/apiResponse'
import { requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const deleted = await deleteAdminTestimonial(useDb(), id)
  return apiOk(deleted, 'Testimoni berhasil dihapus permanen.')
})

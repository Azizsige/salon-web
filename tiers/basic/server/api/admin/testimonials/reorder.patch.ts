import { reorderIdsSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { reorderAdminTestimonials } from '../../../services/adminTestimonials'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const { ids, offset } = await parseValidatedBody(event, reorderIdsSchema)
  const result = await reorderAdminTestimonials(useDb(), ids, offset)
  return apiOk(result, 'Urutan testimoni berhasil diperbarui.')
})

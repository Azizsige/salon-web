import { reorderIdsSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { reorderAdminStaff } from '../../../services/adminStaff'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const { ids, offset } = await parseValidatedBody(event, reorderIdsSchema)
  const result = await reorderAdminStaff(useDb(), ids, offset)
  return apiOk(result, 'Urutan stylist berhasil diperbarui.')
})

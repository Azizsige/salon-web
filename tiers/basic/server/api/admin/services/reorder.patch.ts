import { reorderIdsSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { reorderAdminServices } from '../../../services/adminServices'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const { ids, offset } = await parseValidatedBody(event, reorderIdsSchema)
  const result = await reorderAdminServices(useDb(), ids, offset)
  return apiOk(result, 'Urutan layanan berhasil diperbarui.')
})

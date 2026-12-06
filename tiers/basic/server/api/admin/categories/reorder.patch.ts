import { reorderIdsSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { reorderAdminCategories } from '../../../services/adminCategories'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const { ids, offset } = await parseValidatedBody(event, reorderIdsSchema)
  const result = await reorderAdminCategories(useDb(), ids, offset)
  return apiOk(result, 'Urutan kategori berhasil diperbarui.')
})

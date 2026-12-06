import { reorderIdsSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { reorderAdminGallery } from '../../../services/adminGallery'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const { ids, offset } = await parseValidatedBody(event, reorderIdsSchema)
  const result = await reorderAdminGallery(useDb(), ids, offset)
  return apiOk(result, 'Urutan galeri berhasil diperbarui.')
})

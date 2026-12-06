import { serviceCategoryInputSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { updateAdminCategory } from '../../../services/adminCategories'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody, requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const input = await parseValidatedBody(event, serviceCategoryInputSchema)
  const updated = await updateAdminCategory(useDb(), id, input)
  return apiOk(updated, `Kategori "${input.name}" berhasil diperbarui.`)
})

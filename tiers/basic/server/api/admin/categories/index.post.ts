import { serviceCategoryInputSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { createAdminCategory } from '../../../services/adminCategories'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const input = await parseValidatedBody(event, serviceCategoryInputSchema)
  const created = await createAdminCategory(useDb(), input)
  setResponseStatus(event, 201)
  return apiOk(created, `Kategori "${input.name}" berhasil ditambahkan.`)
})

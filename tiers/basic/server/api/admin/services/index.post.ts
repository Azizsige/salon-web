import { serviceInputSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { createAdminService } from '../../../services/adminServices'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const input = await parseValidatedBody(event, serviceInputSchema)
  const created = await createAdminService(useDb(), input)
  setResponseStatus(event, 201)
  return apiOk(created, `Layanan "${input.name}" berhasil ditambahkan.`)
})

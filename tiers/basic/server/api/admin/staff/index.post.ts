import { staffInputSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { createAdminStaff } from '../../../services/adminStaff'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const input = await parseValidatedBody(event, staffInputSchema)
  const created = await createAdminStaff(useDb(), input)
  setResponseStatus(event, 201)
  return apiOk(created, `Stylist "${input.name}" berhasil ditambahkan.`)
})

import { serviceInputSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { updateAdminService } from '../../../services/adminServices'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody, requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const input = await parseValidatedBody(event, serviceInputSchema)
  const updated = await updateAdminService(useDb(), id, input)
  return apiOk(updated, `Layanan "${input.name}" berhasil diperbarui.`)
})

import { staffInputSchema } from '../../../../../../shared/schemas/adminCatalog'
import { useDb } from '../../../db'
import { updateAdminStaff } from '../../../services/adminStaff'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody, requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const input = await parseValidatedBody(event, staffInputSchema)
  const updated = await updateAdminStaff(useDb(), id, input)
  return apiOk(updated, `Profil stylist "${input.name}" berhasil diperbarui.`)
})

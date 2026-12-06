import { testimonialInputSchema } from '../../../../../../shared/schemas/adminContent'
import { useDb } from '../../../db'
import { updateAdminTestimonial } from '../../../services/adminTestimonials'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody, requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const input = await parseValidatedBody(event, testimonialInputSchema)
  const updated = await updateAdminTestimonial(useDb(), id, input)
  return apiOk(updated, `Testimoni dari "${input.customerName}" berhasil diperbarui.`)
})

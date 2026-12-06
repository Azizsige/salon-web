import { testimonialInputSchema } from '../../../../../../shared/schemas/adminContent'
import { useDb } from '../../../db'
import { createAdminTestimonial } from '../../../services/adminTestimonials'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const input = await parseValidatedBody(event, testimonialInputSchema)
  const created = await createAdminTestimonial(useDb(), input)
  setResponseStatus(event, 201)
  return apiOk(created, `Testimoni dari "${input.customerName}" berhasil ditambahkan.`)
})

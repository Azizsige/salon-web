import { galleryItemInputSchema } from '../../../../../../shared/schemas/adminContent'
import { useDb } from '../../../db'
import { createAdminGalleryItem } from '../../../services/adminGallery'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const input = await parseValidatedBody(event, galleryItemInputSchema)
  const created = await createAdminGalleryItem(useDb(), input)
  setResponseStatus(event, 201)
  return apiOk(created, 'Foto galeri berhasil ditambahkan.')
})

import { galleryItemInputSchema } from '../../../../../../shared/schemas/adminContent'
import { useDb } from '../../../db'
import { updateAdminGalleryItem } from '../../../services/adminGallery'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody, requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const input = await parseValidatedBody(event, galleryItemInputSchema)
  const updated = await updateAdminGalleryItem(useDb(), id, input)
  return apiOk(updated, 'Foto galeri berhasil diperbarui.')
})

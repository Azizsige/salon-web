import { useDb } from '../../../db'
import { deleteAdminGalleryItem } from '../../../services/adminGallery'
import { apiOk } from '../../../utils/apiResponse'
import { requireUuidParam } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event)
  const deleted = await deleteAdminGalleryItem(useDb(), id)
  return apiOk(deleted, 'Foto galeri berhasil dihapus permanen.')
})

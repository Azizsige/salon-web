import { useDb } from '../../../db'
import { getAdminSiteSettings } from '../../../services/adminSiteSettings'
import { apiOk } from '../../../utils/apiResponse'

export default defineEventHandler(async () => {
  const settings = await getAdminSiteSettings(useDb())
  return apiOk(settings, 'Pengaturan situs berhasil dimuat.')
})

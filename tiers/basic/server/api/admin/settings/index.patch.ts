import { siteSettingsInputSchema } from '../../../../../../shared/schemas/adminContent'
import { useDb } from '../../../db'
import { upsertAdminSiteSettings } from '../../../services/adminSiteSettings'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody } from '../../../utils/validation'

export default defineEventHandler(async (event) => {
  const input = await parseValidatedBody(event, siteSettingsInputSchema)
  const saved = await upsertAdminSiteSettings(useDb(), input)
  return apiOk(saved, 'Pengaturan situs berhasil disimpan dan langsung diterapkan ke halaman publik.')
})

import type { SiteSettingsInput } from '../../../../../../shared/schemas/adminContent'
import type { AdminSiteSettings } from '../../../../../../shared/types/admin'
import type { ApiResponse } from '../../../../../../shared/types/api'

export function useAdminSettings() {
  const { runAction } = useApiAction()
  const settings = ref<AdminSiteSettings | null>(null)
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function refresh() {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<ApiResponse<AdminSiteSettings | null>>('/api/admin/settings')
      settings.value = res.data
    } catch (err) {
      error.value = extractApiError(err).message
    } finally {
      loading.value = false
    }
  }

  async function saveSettings(input: SiteSettingsInput) {
    const res = await runAction(() =>
      $fetch<ApiResponse<AdminSiteSettings>>('/api/admin/settings', {
        method: 'PATCH',
        body: input,
      }),
    )
    if (res.data) settings.value = res.data
    return res
  }

  return { settings, loading, error, refresh, saveSettings }
}

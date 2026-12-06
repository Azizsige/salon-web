import type { GalleryItemInput } from '../../../../../../shared/schemas/adminContent'
import type { AdminGalleryItem, AdminService, AdminStaff } from '../../../../../../shared/types/admin'
import type { ApiPaginatedResponse, ApiPaginationMeta, ApiResponse, ApiStatusCounts } from '../../../../../../shared/types/api'

const defaultMeta = (): ApiPaginationMeta => ({ page: 1, limit: 20, total: 0, totalPages: 1 })
const defaultCounts = (): ApiStatusCounts => ({ all: 0, active: 0, inactive: 0 })

export function useAdminGallery() {
  const { runAction } = useApiAction()
  const items = ref<AdminGalleryItem[]>([])
  const services = ref<AdminService[]>([])
  const staffList = ref<AdminStaff[]>([])
  const pagination = ref<ApiPaginationMeta>(defaultMeta())
  const counts = ref<ApiStatusCounts>(defaultCounts())
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function loadOptions() {
    try {
      const [serviceRes, staffRes] = await Promise.all([
        $fetch<ApiPaginatedResponse<AdminService>>('/api/admin/services', { query: { page: 1, limit: 100 } }),
        $fetch<ApiPaginatedResponse<AdminStaff>>('/api/admin/staff', { query: { page: 1, limit: 100 } }),
      ])
      services.value = serviceRes.data
      staffList.value = staffRes.data
    } catch {
      // Options remain empty if auxiliary requests fail; main gallery error handles page state
    }
  }

  async function fetchList(query: Record<string, string | number>) {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<ApiPaginatedResponse<AdminGalleryItem>>('/api/admin/gallery', { query })
      items.value = res.data
      pagination.value = res.meta.pagination
      if (res.meta.counts) counts.value = res.meta.counts
    } catch (err) {
      error.value = extractApiError(err).message
    } finally {
      loading.value = false
    }
  }

  const saveItem = (input: GalleryItemInput, id?: string) =>
    runAction(() =>
      $fetch<ApiResponse<unknown>>(id ? `/api/admin/gallery/${id}` : '/api/admin/gallery', {
        method: id ? 'PATCH' : 'POST',
        body: input,
      }),
    )

  const deleteItem = (id: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(`/api/admin/gallery/${id}`, { method: 'DELETE' }))

  async function reorderItems(orderedIds: string[], offset: number) {
    const map = new Map(items.value.map(item => [item.id, item]))
    items.value = orderedIds.map((id, i) => ({ ...map.get(id)!, sortOrder: offset + i + 1 }))
    return runAction(() =>
      $fetch<ApiResponse<unknown>>('/api/admin/gallery/reorder', {
        method: 'PATCH',
        body: { ids: orderedIds, offset },
      }),
    )
  }

  return { items, services, staffList, pagination, counts, loading, error, loadOptions, fetchList, saveItem, deleteItem, reorderItems }
}

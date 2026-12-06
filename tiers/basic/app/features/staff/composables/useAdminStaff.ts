import type { StaffInput } from '../../../../../../shared/schemas/adminCatalog'
import type { AdminStaff } from '../../../../../../shared/types/admin'
import type { ApiPaginatedResponse, ApiPaginationMeta, ApiResponse } from '../../../../../../shared/types/api'

const defaultMeta = (): ApiPaginationMeta => ({ page: 1, limit: 10, total: 0, totalPages: 1 })

export function useAdminStaff() {
  const { runAction } = useApiAction()
  const items = ref<AdminStaff[]>([])
  const pagination = ref<ApiPaginationMeta>(defaultMeta())
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function fetchList(query: Record<string, string | number>) {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<ApiPaginatedResponse<AdminStaff>>('/api/admin/staff', { query })
      items.value = res.data
      pagination.value = res.meta.pagination
    } catch (err) {
      error.value = extractApiError(err).message
    } finally {
      loading.value = false
    }
  }

  const saveStaff = (input: StaffInput, id?: string) =>
    runAction(() =>
      $fetch<ApiResponse<unknown>>(id ? `/api/admin/staff/${id}` : '/api/admin/staff', {
        method: id ? 'PATCH' : 'POST',
        body: input,
      }),
    )

  const deleteStaff = (id: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(`/api/admin/staff/${id}`, { method: 'DELETE' }))

  async function reorderStaff(orderedIds: string[], offset: number) {
    const map = new Map(items.value.map(item => [item.id, item]))
    items.value = orderedIds.map((id, i) => ({ ...map.get(id)!, sortOrder: offset + i + 1 }))
    return runAction(() =>
      $fetch<ApiResponse<unknown>>('/api/admin/staff/reorder', {
        method: 'PATCH',
        body: { ids: orderedIds, offset },
      }),
    )
  }

  return { items, pagination, loading, error, fetchList, saveStaff, deleteStaff, reorderStaff }
}

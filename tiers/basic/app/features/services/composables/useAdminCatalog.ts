import type { ServiceCategoryInput, ServiceInput } from '../../../../../../shared/schemas/adminCatalog'
import type { AdminCategory, AdminService } from '../../../../../../shared/types/admin'
import type { ApiPaginatedResponse, ApiPaginationMeta, ApiResponse } from '../../../../../../shared/types/api'

const defaultMeta = (): ApiPaginationMeta => ({ page: 1, limit: 10, total: 0, totalPages: 1 })

export function useAdminCatalog() {
  const { runAction } = useApiAction()
  const categories = ref<AdminCategory[]>([])
  const allCategories = ref<AdminCategory[]>([])
  const services = ref<AdminService[]>([])
  const servicePagination = ref<ApiPaginationMeta>(defaultMeta())
  const categoryPagination = ref<ApiPaginationMeta>(defaultMeta())
  const serviceTotalAll = ref(0)
  const categoryTotalAll = ref(0)
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function fetchServices(query: Record<string, string | number>) {
    loading.value = true
    error.value = null
    try {
      const [svcRes, allCatRes] = await Promise.all([
        $fetch<ApiPaginatedResponse<AdminService>>('/api/admin/services', { query }),
        $fetch<ApiPaginatedResponse<AdminCategory>>('/api/admin/categories', { query: { page: 1, limit: 100 } }),
      ])
      services.value = svcRes.data
      servicePagination.value = svcRes.meta.pagination
      allCategories.value = allCatRes.data
      categoryTotalAll.value = allCatRes.meta.pagination.total
      if (!query.search && (!query.categoryId || query.categoryId === 'all') && (!query.status || query.status === 'all')) {
        serviceTotalAll.value = svcRes.meta.pagination.total
      }
    } catch (err) {
      error.value = extractApiError(err).message
    } finally {
      loading.value = false
    }
  }

  async function fetchCategories(query: Record<string, string | number>) {
    loading.value = true
    error.value = null
    try {
      const catRes = await $fetch<ApiPaginatedResponse<AdminCategory>>('/api/admin/categories', { query })
      categories.value = catRes.data
      categoryPagination.value = catRes.meta.pagination
      if (!query.search && (!query.status || query.status === 'all')) {
        categoryTotalAll.value = catRes.meta.pagination.total
      }
    } catch (err) {
      error.value = extractApiError(err).message
    } finally {
      loading.value = false
    }
  }

  const saveCategory = (input: ServiceCategoryInput, id?: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(id ? `/api/admin/categories/${id}` : '/api/admin/categories', { method: id ? 'PATCH' : 'POST', body: input }))

  const deleteCategory = (id: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(`/api/admin/categories/${id}`, { method: 'DELETE' }))

  const saveService = (input: ServiceInput, id?: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(id ? `/api/admin/services/${id}` : '/api/admin/services', { method: id ? 'PATCH' : 'POST', body: input }))

  const deleteService = (id: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(`/api/admin/services/${id}`, { method: 'DELETE' }))

  async function reorderServices(orderedIds: string[], offset: number) {
    const map = new Map(services.value.map(s => [s.id, s]))
    services.value = orderedIds.map((id, i) => ({ ...map.get(id)!, sortOrder: offset + i + 1 }))
    return runAction(() => $fetch<ApiResponse<unknown>>('/api/admin/services/reorder', { method: 'PATCH', body: { ids: orderedIds, offset } }))
  }

  async function reorderCategories(orderedIds: string[], offset: number) {
    const map = new Map(categories.value.map(c => [c.id, c]))
    categories.value = orderedIds.map((id, i) => ({ ...map.get(id)!, sortOrder: offset + i + 1 }))
    return runAction(() => $fetch<ApiResponse<unknown>>('/api/admin/categories/reorder', { method: 'PATCH', body: { ids: orderedIds, offset } }))
  }

  return {
    categories,
    allCategories,
    services,
    servicePagination,
    categoryPagination,
    serviceTotalAll,
    categoryTotalAll,
    loading,
    error,
    fetchServices,
    fetchCategories,
    saveCategory,
    deleteCategory,
    saveService,
    deleteService,
    reorderServices,
    reorderCategories,
  }
}

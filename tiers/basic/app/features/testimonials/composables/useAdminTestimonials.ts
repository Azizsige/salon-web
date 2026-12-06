import type { TestimonialInput } from '../../../../../../shared/schemas/adminContent'
import type { AdminService, AdminTestimonial } from '../../../../../../shared/types/admin'
import type { ApiPaginatedResponse, ApiPaginationMeta, ApiResponse, ApiStatusCounts, ApiTestimonialSummary } from '../../../../../../shared/types/api'

const defaultMeta = (): ApiPaginationMeta => ({ page: 1, limit: 10, total: 0, totalPages: 1 })
const defaultCounts = (): ApiStatusCounts => ({ all: 0, active: 0, inactive: 0 })
const defaultSummary = (): ApiTestimonialSummary => ({ avgRating: null, realCount: 0, demoCount: 0, featuredCount: 0, maxFeatured: 3 })

export function useAdminTestimonials() {
  const { runAction } = useApiAction()
  const items = ref<AdminTestimonial[]>([])
  const services = ref<AdminService[]>([])
  const pagination = ref<ApiPaginationMeta>(defaultMeta())
  const counts = ref<ApiStatusCounts>(defaultCounts())
  const summary = ref<ApiTestimonialSummary>(defaultSummary())
  const loading = ref(true)
  const error = ref<string | null>(null)

  async function loadServices() {
    try {
      const res = await $fetch<ApiPaginatedResponse<AdminService>>('/api/admin/services', { query: { page: 1, limit: 100 } })
      services.value = res.data
    } catch {
      // Auxiliary option load failure does not block main testimonials table
    }
  }

  async function fetchList(query: Record<string, string | number>) {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<ApiPaginatedResponse<AdminTestimonial>>('/api/admin/testimonials', { query })
      items.value = res.data
      pagination.value = res.meta.pagination
      if (res.meta.counts) counts.value = res.meta.counts
      if (res.meta.summary) summary.value = res.meta.summary
    } catch (err) {
      error.value = extractApiError(err).message
    } finally {
      loading.value = false
    }
  }

  const saveTestimonial = (input: TestimonialInput, id?: string) =>
    runAction(() =>
      $fetch<ApiResponse<unknown>>(id ? `/api/admin/testimonials/${id}` : '/api/admin/testimonials', {
        method: id ? 'PATCH' : 'POST',
        body: input,
      }),
    )

  const deleteTestimonial = (id: string) =>
    runAction(() => $fetch<ApiResponse<unknown>>(`/api/admin/testimonials/${id}`, { method: 'DELETE' }))

  async function reorderTestimonials(orderedIds: string[], offset: number) {
    const map = new Map(items.value.map(item => [item.id, item]))
    items.value = orderedIds.map((id, i) => ({ ...map.get(id)!, sortOrder: offset + i + 1 }))
    return runAction(() =>
      $fetch<ApiResponse<unknown>>('/api/admin/testimonials/reorder', {
        method: 'PATCH',
        body: { ids: orderedIds, offset },
      }),
    )
  }

  return { items, services, pagination, counts, summary, loading, error, loadServices, fetchList, saveTestimonial, deleteTestimonial, reorderTestimonials }
}

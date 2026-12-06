import type { AdminBookingsQuery, AdminBookingStatusInput } from '../../../../../../shared/schemas/booking'
import type { ApiPaginatedResponse, ApiPaginationMeta, ApiResponse } from '../../../../../../shared/types/api'
import type { AdminBookingCounts, AdminBookingItem, BookingStatus } from '../../../../../../shared/types/booking'
import { extractApiError, useApiAction } from '../../../composables/useApiAction'

const emptyPagination: ApiPaginationMeta = { page: 1, limit: 10, total: 0, totalPages: 1 }
const emptyCounts: AdminBookingCounts = { all: 0, pending: 0, confirmed: 0, done: 0, cancelled: 0 }

export function useAdminBookingQueryState() {
  const search = ref('')
  const debouncedSearch = refDebounced(search, 250)
  const status = ref<'all' | BookingStatus>('all')
  const date = ref('')
  const sort = ref<'terbaru' | 'tanggalAsc' | 'tanggalDesc'>('terbaru')
  const page = ref(1)
  const limit = ref(10)

  watch([debouncedSearch, status, date, sort, limit], () => {
    page.value = 1
  })

  const query = computed<AdminBookingsQuery>(() => ({
    page: page.value,
    limit: limit.value,
    search: debouncedSearch.value.trim(),
    status: status.value,
    date: date.value,
    sort: sort.value,
  }))

  const hasActiveFilter = computed(() =>
    Boolean(debouncedSearch.value.trim() || status.value !== 'all' || date.value),
  )

  function resetFilters() {
    search.value = ''
    status.value = 'all'
    date.value = ''
    sort.value = 'terbaru'
    page.value = 1
  }

  return { search, status, date, sort, page, limit, query, hasActiveFilter, resetFilters }
}

export function useAdminBookings() {
  const { runAction } = useApiAction()
  const items = ref<AdminBookingItem[]>([])
  const pagination = ref<ApiPaginationMeta>({ ...emptyPagination })
  const counts = ref<AdminBookingCounts>({ ...emptyCounts })
  const salonName = ref('Studio Salon')
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchBookings(query: AdminBookingsQuery) {
    loading.value = true
    error.value = null
    try {
      const res = await $fetch<ApiPaginatedResponse<AdminBookingItem>>('/api/admin/bookings', { query })
      items.value = res.data
      pagination.value = res.meta.pagination
      counts.value = res.meta.bookingCounts ?? { ...emptyCounts }
      salonName.value = res.meta.salon?.salonName || 'Studio Salon'
    } catch (err: unknown) {
      error.value = extractApiError(err, 'Gagal memuat daftar booking.').message
    } finally {
      loading.value = false
    }
  }

  async function updateStatus(id: string, payload: AdminBookingStatusInput) {
    return runAction(() =>
      $fetch<ApiResponse<AdminBookingItem>>(`/api/admin/bookings/${id}`, {
        method: 'PATCH',
        body: payload,
      }),
    )
  }

  return { items, pagination, counts, salonName, loading, error, fetchBookings, updateStatus }
}

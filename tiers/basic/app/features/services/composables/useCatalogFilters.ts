import type { CatalogSortKey, CatalogStatusKey } from '../components/AdminCatalogToolbar.vue'

export function moveOrderIds<T extends { id: string }>(list: T[], from: number, to: number): string[] {
  const next = [...list]
  const [moved] = next.splice(from, 1)
  if (moved) next.splice(to, 0, moved)
  return next.map(item => item.id)
}

export function useCatalogQueryState() {
  const activeTab = ref<'services' | 'categories'>('services')
  const search = ref('')
  const debouncedSearch = refDebounced(search, 300)
  const selectedCategory = ref('all')
  const status = ref<CatalogStatusKey>('all')
  const sortBy = ref<CatalogSortKey>('urut')
  const page = ref(1)
  const limit = ref(10)

  watch(activeTab, () => {
    search.value = ''
    status.value = 'all'
    sortBy.value = 'urut'
    page.value = 1
  })

  watch([debouncedSearch, selectedCategory, status, sortBy, limit], () => {
    page.value = 1
  })

  const serviceQuery = computed(() => ({
    page: page.value,
    limit: limit.value,
    search: debouncedSearch.value.trim(),
    categoryId: selectedCategory.value,
    status: status.value,
    sort: sortBy.value,
  }))

  const categoryQuery = computed(() => ({
    page: page.value,
    limit: limit.value,
    search: debouncedSearch.value.trim(),
    status: status.value,
    sort: sortBy.value === 'nama' ? 'nama' : 'urut',
  }))

  const hasActiveFilter = computed(() =>
    Boolean(debouncedSearch.value.trim())
    || status.value !== 'all'
    || (activeTab.value === 'services' && selectedCategory.value !== 'all'),
  )

  const canReorder = computed(() => sortBy.value === 'urut' && !hasActiveFilter.value)

  return {
    activeTab,
    search,
    selectedCategory,
    status,
    sortBy,
    page,
    limit,
    serviceQuery,
    categoryQuery,
    hasActiveFilter,
    canReorder,
  }
}

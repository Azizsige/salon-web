<script setup lang="ts">
import type { ApiPaginationMeta } from '../../../../shared/types/api'

const props = defineProps<{
  pagination: ApiPaginationMeta
  itemLabel?: string
}>()

const emit = defineEmits<{
  'update:page': [page: number]
  'update:limit': [limit: number]
}>()

const limitOptions = [
  { label: '5 / halaman', value: 5 },
  { label: '10 / halaman', value: 10 },
  { label: '20 / halaman', value: 20 },
  { label: '50 / halaman', value: 50 },
]

const rangeText = computed(() => {
  const { page, limit, total } = props.pagination
  if (total === 0) return `Menampilkan 0 ${props.itemLabel ?? 'data'}`
  const start = (page - 1) * limit + 1
  const end = Math.min(page * limit, total)
  return `Menampilkan ${start}-${end} dari ${total} ${props.itemLabel ?? 'data'}`
})
</script>

<template>
  <div
    v-if="pagination.total > 0"
    class="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#E7E2D9] bg-white px-4 py-3 sm:flex-row"
  >
    <div class="flex flex-wrap items-center gap-3">
      <p class="text-xs font-medium tabular-nums text-[#57534E]">
        {{ rangeText }}
      </p>
      <USelect
        :model-value="pagination.limit"
        :items="limitOptions"
        value-key="value"
        size="sm"
        aria-label="Jumlah baris per halaman"
        class="w-32"
        @update:model-value="(v) => emit('update:limit', Number(v))"
      />
    </div>

    <UPagination
      :page="pagination.page"
      :total="pagination.total"
      :items-per-page="pagination.limit"
      :sibling-count="1"
      show-edges
      size="sm"
      color="neutral"
      variant="outline"
      active-color="primary"
      active-variant="solid"
      @update:page="(p) => emit('update:page', p)"
    />
  </div>
</template>

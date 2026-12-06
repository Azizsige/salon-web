<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import type { ApiStatusCounts } from '../../../../../../shared/types/api'

export type TestimonialSortKey = 'urut' | 'terbaru' | 'ratingDesc'
export type TestimonialStatusKey = 'all' | 'active' | 'inactive'

const props = defineProps<{
  search: string
  rating: string
  source: string
  status: TestimonialStatusKey
  sortBy: TestimonialSortKey
  counts: ApiStatusCounts
}>()

const emit = defineEmits<{
  'update:search': [value: string]
  'update:rating': [value: string]
  'update:source': [value: string]
  'update:status': [value: TestimonialStatusKey]
  'update:sortBy': [value: TestimonialSortKey]
}>()

const statusTabs = computed<TabsItem[]>(() => [
  { label: `Semua (${props.counts.all})`, value: 'all' },
  { label: `Tampil (${props.counts.active})`, value: 'active' },
  { label: `Disembunyikan (${props.counts.inactive})`, value: 'inactive' },
])

const ratingOptions = [
  { label: 'Semua rating', value: 'all' },
  { label: '5 bintang', value: '5' },
  { label: '4 bintang', value: '4' },
  { label: '3 ke bawah', value: '3below' },
]

const sourceOptions = [
  { label: 'Semua sumber', value: 'all' },
  { label: 'Google Maps', value: 'Google Maps' },
  { label: 'Instagram', value: 'Instagram' },
  { label: 'WhatsApp', value: 'WhatsApp' },
  { label: 'Lainnya', value: 'Lainnya' },
  { label: 'Contoh demo', value: 'demo' },
]

const sortOptions = [
  { label: 'Urutan tampil', value: 'urut' },
  { label: 'Terbaru', value: 'terbaru' },
  { label: 'Rating tertinggi', value: 'ratingDesc' },
]
</script>

<template>
  <div class="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
    <div class="max-w-full overflow-x-auto">
      <UTabs
        :model-value="status"
        :items="statusTabs"
        :content="false"
        color="neutral"
        variant="pill"
        class="w-fit"
        :ui="{
          list: 'rounded-xl border border-[#E7E2D9] bg-white p-1',
          indicator: 'rounded-lg bg-[#1C1917]',
          trigger: 'min-h-10 whitespace-nowrap px-3.5 text-xs font-semibold sm:text-sm data-[state=active]:text-white data-[state=inactive]:text-[#57534E]',
        }"
        @update:model-value="(v) => emit('update:status', v as TestimonialStatusKey)"
      />
    </div>

    <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <UInput :model-value="search" type="search" icon="i-heroicons-magnifying-glass" placeholder="Cari pelanggan atau ulasan" aria-label="Cari testimoni" class="w-full sm:w-52" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:search', String(v ?? ''))" />
      <USelect :model-value="rating" :items="ratingOptions" value-key="value" aria-label="Filter rating" class="w-full sm:w-36" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:rating', String(v))" />
      <USelect :model-value="source" :items="sourceOptions" value-key="value" aria-label="Filter sumber ulasan" class="w-full sm:w-38" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:source', String(v))" />
      <USelect :model-value="sortBy" :items="sortOptions" value-key="value" aria-label="Urutkan testimoni" class="w-full sm:w-40" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:sortBy', v as TestimonialSortKey)" />
    </div>
  </div>
</template>

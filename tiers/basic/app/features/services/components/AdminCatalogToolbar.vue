<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import type { AdminCategory } from '../../../../../../shared/types/admin'

export type CatalogSortKey = 'urut' | 'nama' | 'hargaAsc' | 'hargaDesc'
export type CatalogStatusKey = 'all' | 'active' | 'inactive'

const props = defineProps<{
  activeTab: 'services' | 'categories'
  serviceTotal: number
  categoryTotal: number
  categories: AdminCategory[]
  search: string
  selectedCategory: string
  status: CatalogStatusKey
  sortBy: CatalogSortKey
}>()

const emit = defineEmits<{
  'update:activeTab': [value: 'services' | 'categories']
  'update:search': [value: string]
  'update:selectedCategory': [value: string]
  'update:status': [value: CatalogStatusKey]
  'update:sortBy': [value: CatalogSortKey]
}>()

const tabItems = computed<TabsItem[]>(() => [
  { label: `Layanan (${props.serviceTotal})`, value: 'services' },
  { label: `Kategori (${props.categoryTotal})`, value: 'categories' },
])

const categoryOptions = computed(() => [
  { label: 'Semua kategori', value: 'all' },
  ...props.categories.map(c => ({ label: c.name, value: c.id })),
])

const statusOptions = [
  { label: 'Semua status', value: 'all' },
  { label: 'Aktif', value: 'active' },
  { label: 'Mati', value: 'inactive' },
]

const sortOptions = computed(() =>
  props.activeTab === 'services'
    ? [
        { label: 'Urutan tampil', value: 'urut' },
        { label: 'Nama A-Z', value: 'nama' },
        { label: 'Harga terendah', value: 'hargaAsc' },
        { label: 'Harga tertinggi', value: 'hargaDesc' },
      ]
    : [
        { label: 'Urutan tampil', value: 'urut' },
        { label: 'Nama A-Z', value: 'nama' },
      ],
)
</script>

<template>
  <div class="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
    <UTabs
      :model-value="activeTab"
      :items="tabItems"
      :content="false"
      color="neutral"
      variant="pill"
      class="w-fit"
      :ui="{
        list: 'rounded-xl border border-[#E7E2D9] bg-white p-1',
        indicator: 'rounded-lg bg-[#1C1917]',
        trigger: 'min-h-10 px-4 text-sm font-semibold data-[state=active]:text-white data-[state=inactive]:text-[#57534E]',
      }"
      @update:model-value="(v) => emit('update:activeTab', v as 'services' | 'categories')"
    />

    <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
      <UInput :model-value="search" type="search" icon="i-heroicons-magnifying-glass" :placeholder="activeTab === 'services' ? 'Cari layanan' : 'Cari kategori'" :aria-label="activeTab === 'services' ? 'Cari layanan' : 'Cari kategori'" class="w-full sm:w-52" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:search', String(v ?? ''))" />
      <USelect v-if="activeTab === 'services' && categories.length > 0" :model-value="selectedCategory" :items="categoryOptions" value-key="value" aria-label="Filter kategori layanan" class="w-full sm:w-44" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:selectedCategory', String(v))" />
      <USelect :model-value="status" :items="statusOptions" value-key="value" aria-label="Filter status tampil" class="w-full sm:w-36" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:status', v as CatalogStatusKey)" />
      <USelect :model-value="sortBy" :items="sortOptions" value-key="value" aria-label="Urutkan daftar" class="w-full sm:w-40" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" @update:model-value="(v) => emit('update:sortBy', v as CatalogSortKey)" />
    </div>
  </div>
</template>

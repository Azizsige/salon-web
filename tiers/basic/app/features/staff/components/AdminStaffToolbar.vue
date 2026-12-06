<script setup lang="ts">
export type StaffSortKey = 'urut' | 'nama'
export type StaffStatusKey = 'all' | 'active' | 'inactive'

defineProps<{
  search: string
  status: StaffStatusKey
  sortBy: StaffSortKey
}>()

const emit = defineEmits<{
  'update:search': [value: string]
  'update:status': [value: StaffStatusKey]
  'update:sortBy': [value: StaffSortKey]
}>()

const statusOptions = [
  { label: 'Semua status', value: 'all' },
  { label: 'Tampil di situs', value: 'active' },
  { label: 'Disembunyikan', value: 'inactive' },
]

const sortOptions = [
  { label: 'Urutan tampil', value: 'urut' },
  { label: 'Nama A-Z', value: 'nama' },
]
</script>

<template>
  <div class="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
    <UInput
      :model-value="search"
      type="search"
      icon="i-heroicons-magnifying-glass"
      placeholder="Cari nama, jabatan, atau bio stylist"
      aria-label="Cari stylist"
      class="w-full sm:w-72"
      :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }"
      @update:model-value="(v) => emit('update:search', String(v ?? ''))"
    />

    <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
      <USelect
        :model-value="status"
        :items="statusOptions"
        value-key="value"
        aria-label="Filter status stylist"
        class="w-full sm:w-44"
        :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }"
        @update:model-value="(v) => emit('update:status', v as StaffStatusKey)"
      />
      <USelect
        :model-value="sortBy"
        :items="sortOptions"
        value-key="value"
        aria-label="Urutkan stylist"
        class="w-full sm:w-40"
        :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }"
        @update:model-value="(v) => emit('update:sortBy', v as StaffSortKey)"
      />
    </div>
  </div>
</template>

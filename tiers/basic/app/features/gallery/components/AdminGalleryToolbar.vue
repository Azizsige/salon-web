<script setup lang="ts">
import type { TabsItem } from '@nuxt/ui'
import type { AdminService, AdminStaff } from '../../../../../../shared/types/admin'
import type { ApiStatusCounts } from '../../../../../../shared/types/api'

export type GalleryStatusKey = 'all' | 'active' | 'inactive'

const props = defineProps<{
  status: GalleryStatusKey
  serviceId: string
  staffId: string
  counts: ApiStatusCounts
  services: AdminService[]
  staffList: AdminStaff[]
}>()

const emit = defineEmits<{
  'update:status': [value: GalleryStatusKey]
  'update:serviceId': [value: string]
  'update:staffId': [value: string]
}>()

const statusTabs = computed<TabsItem[]>(() => [
  { label: `Semua (${props.counts.all})`, value: 'all' },
  { label: `Tampil (${props.counts.active})`, value: 'active' },
  { label: `Disembunyikan (${props.counts.inactive})`, value: 'inactive' },
])

const serviceOptions = computed(() => [
  { label: 'Semua layanan', value: 'all' },
  ...props.services.map(s => ({ label: s.name, value: s.id })),
])

const staffOptions = computed(() => [
  { label: 'Semua stylist', value: 'all' },
  ...props.staffList.map(s => ({ label: s.name, value: s.id })),
])
</script>

<template>
  <div class="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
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
        @update:model-value="(v) => emit('update:status', v as GalleryStatusKey)"
      />
    </div>

    <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
      <USelect
        :model-value="serviceId"
        :items="serviceOptions"
        value-key="value"
        aria-label="Filter berdasarkan layanan"
        class="w-full sm:w-52"
        :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }"
        @update:model-value="(v) => emit('update:serviceId', String(v))"
      />
      <USelect
        :model-value="staffId"
        :items="staffOptions"
        value-key="value"
        aria-label="Filter berdasarkan stylist"
        class="w-full sm:w-44"
        :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }"
        @update:model-value="(v) => emit('update:staffId', String(v))"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import type { AdminService } from '../../../../../../shared/types/admin'
import { getCategoryBadgeClass } from '../utils/categoryBadge'

const props = defineProps<{ items: AdminService[], canReorder: boolean }>()

const emit = defineEmits<{
  edit: [item: AdminService]
  delete: [item: AdminService]
  toggleActive: [item: AdminService]
  move: [oldIndex: number, newIndex: number]
}>()

const tableRef = ref<{ tableRef?: HTMLTableElement | null } | null>(null)
const tbodyEl = computed(() => tableRef.value?.tableRef?.querySelector('tbody') ?? null)
useTableSortable(tbodyEl, toRef(props, 'canReorder'), (from, to) => emit('move', from, to))

const columns: TableColumn<AdminService>[] = [
  { id: 'drag', header: '', meta: { class: { th: 'w-12 px-3', td: 'w-12 px-3' } } },
  { accessorKey: 'name', header: 'Layanan', meta: { class: { th: 'min-w-0', td: 'max-w-xs' } } },
  { accessorKey: 'categoryName', header: 'Kategori', meta: { class: { th: 'w-44', td: 'w-44' } } },
  { accessorKey: 'priceIdr', header: 'Harga', meta: { class: { th: 'w-32', td: 'w-32' } } },
  { accessorKey: 'durationMinutes', header: 'Durasi', meta: { class: { th: 'w-28', td: 'w-28' } } },
  { accessorKey: 'isActive', header: 'Tampil', meta: { class: { th: 'w-28', td: 'w-28' } } },
  { id: 'actions', header: 'Aksi', meta: { class: { th: 'w-32 text-right', td: 'w-32 text-right' } } },
]

const tableMeta = { class: { tr: (row: { original: AdminService }) => !row.original.isActive ? 'bg-[#FAF8F5]' : '' } }
const tableUi = {
  root: 'w-full',
  base: 'w-full',
  thead: 'border-b border-[#E7E2D9]',
  th: 'py-3 text-xs font-semibold text-[#57534E]',
  tbody: 'services-sortable-tbody divide-y divide-[#F0EBE3]',
  td: 'py-3.5 text-sm text-[#1C1917]',
}
</script>

<template>
  <div class="space-y-3">
    <p class="text-xs text-[#57534E]">Seret ikon di kiri untuk mengubah urutan tampil saat mode Urutan tampil aktif, atau gunakan menu titik tiga. Layanan yang dimatikan tidak muncul di halaman salon.</p>
    <div class="w-full overflow-hidden rounded-2xl border border-[#E7E2D9] bg-white">
      <div class="hidden lg:block">
        <UTable ref="tableRef" :data="items" :columns="columns" :meta="tableMeta" :get-row-id="row => row.id" :ui="tableUi">
          <template #drag-cell="{ row }">
            <AdminDragHandle :enabled="canReorder" :label="row.original.name" />
          </template>
          <template #name-cell="{ row }">
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold" :class="row.original.isActive ? 'text-[#1C1917]' : 'text-[#57534E]'">{{ row.original.name }}</p>
              <p v-if="row.original.description" class="mt-0.5 truncate text-xs text-[#57534E]">{{ row.original.description }}</p>
            </div>
          </template>
          <template #categoryName-cell="{ row }">
            <UBadge variant="soft" class="rounded-full px-3 py-1 text-xs font-semibold" :class="getCategoryBadgeClass(row.original.categoryName)">{{ row.original.categoryName }}</UBadge>
          </template>
          <template #priceIdr-cell="{ row }">
            <span class="font-semibold tabular-nums" :class="row.original.isActive ? 'text-[#1C1917]' : 'text-[#57534E]'">{{ formatIdr(row.original.priceIdr) }}</span>
          </template>
          <template #durationMinutes-cell="{ row }">
            <span class="tabular-nums text-[#57534E]">{{ formatDuration(row.original.durationMinutes) }}</span>
          </template>
          <template #isActive-cell="{ row }">
            <div class="flex items-center gap-2">
              <USwitch :model-value="row.original.isActive" :aria-label="`Tampilkan ${row.original.name}`" @update:model-value="emit('toggleActive', row.original)" />
              <span class="text-xs font-medium text-[#57534E]">{{ row.original.isActive ? 'Aktif' : 'Mati' }}</span>
            </div>
          </template>
          <template #actions-cell="{ row }">
            <AdminCatalogRowMenu :item-label="row.original.name" :is-active="row.original.isActive" :can-move-up="canReorder && row.index > 0" :can-move-down="canReorder && row.index < items.length - 1" @edit="emit('edit', row.original)" @toggle-active="emit('toggleActive', row.original)" @move-up="emit('move', row.index, row.index - 1)" @move-down="emit('move', row.index, row.index + 1)" @delete="emit('delete', row.original)" />
          </template>
        </UTable>
      </div>

      <ul class="divide-y divide-[#F0EBE3] lg:hidden">
        <li v-for="(item, idx) in items" :key="item.id" class="space-y-3 p-4" :class="!item.isActive ? 'bg-[#FAF8F5]' : ''">
          <div class="flex items-start justify-between gap-3">
            <div class="min-w-0 space-y-1">
              <p class="font-semibold" :class="item.isActive ? 'text-[#1C1917]' : 'text-[#57534E]'">{{ item.name }}</p>
              <div class="flex flex-wrap items-center gap-2">
                <UBadge variant="soft" class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold" :class="getCategoryBadgeClass(item.categoryName)">{{ item.categoryName }}</UBadge>
                <span class="text-xs text-[#57534E]">{{ formatDuration(item.durationMinutes) }}</span>
              </div>
            </div>
            <span class="shrink-0 text-sm font-semibold tabular-nums text-[#1C1917]">{{ formatIdr(item.priceIdr) }}</span>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <USwitch :model-value="item.isActive" :aria-label="`Tampilkan ${item.name}`" @update:model-value="emit('toggleActive', item)" />
              <span class="text-xs font-medium text-[#57534E]">{{ item.isActive ? 'Aktif' : 'Mati' }}</span>
            </div>
            <AdminCatalogRowMenu :item-label="item.name" :is-active="item.isActive" :can-move-up="canReorder && idx > 0" :can-move-down="canReorder && idx < items.length - 1" @edit="emit('edit', item)" @toggle-active="emit('toggleActive', item)" @move-up="emit('move', idx, idx - 1)" @move-down="emit('move', idx, idx + 1)" @delete="emit('delete', item)" />
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

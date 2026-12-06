<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import type { AdminCategory } from '../../../../../../shared/types/admin'
import { getCategoryBadgeClass } from '../utils/categoryBadge'

const props = defineProps<{ items: AdminCategory[], canReorder: boolean }>()

const emit = defineEmits<{
  edit: [item: AdminCategory]
  delete: [item: AdminCategory]
  toggleActive: [item: AdminCategory]
  move: [oldIndex: number, newIndex: number]
}>()

const tableRef = ref<{ tableRef?: HTMLTableElement | null } | null>(null)
const tbodyEl = computed(() => tableRef.value?.tableRef?.querySelector('tbody') ?? null)
useTableSortable(tbodyEl, toRef(props, 'canReorder'), (from, to) => emit('move', from, to))

const columns: TableColumn<AdminCategory>[] = [
  { id: 'drag', header: '', meta: { class: { th: 'w-12 px-3', td: 'w-12 px-3' } } },
  { accessorKey: 'name', header: 'Kategori', meta: { class: { th: 'min-w-0', td: 'max-w-xs' } } },
  { accessorKey: 'slug', header: 'Slug', meta: { class: { th: 'w-44', td: 'w-44' } } },
  { accessorKey: 'serviceCount', header: 'Layanan', meta: { class: { th: 'w-32', td: 'w-32' } } },
  { accessorKey: 'sortOrder', header: 'Urutan', meta: { class: { th: 'w-28', td: 'w-28' } } },
  { accessorKey: 'isActive', header: 'Tampil', meta: { class: { th: 'w-28', td: 'w-28' } } },
  { id: 'actions', header: 'Aksi', meta: { class: { th: 'w-32 text-right', td: 'w-32 text-right' } } },
]

const tableMeta = { class: { tr: (row: { original: AdminCategory }) => !row.original.isActive ? 'bg-[#FAF8F5]' : '' } }
</script>

<template>
  <div class="space-y-3">
    <p class="text-xs text-[#57534E]">Seret ikon di kiri untuk mengubah urutan kategori di halaman salon, atau gunakan menu titik tiga. Kategori yang dimatikan disembunyikan dari halaman publik.</p>
    <div class="w-full overflow-hidden rounded-2xl border border-[#E7E2D9] bg-white">
      <div class="hidden lg:block">
        <UTable
          ref="tableRef"
          :data="items"
          :columns="columns"
          :meta="tableMeta"
          :get-row-id="row => row.id"
          :ui="{
            root: 'w-full',
            base: 'w-full',
            thead: 'border-b border-[#E7E2D9]',
            th: 'py-3 text-xs font-semibold text-[#57534E]',
            tbody: 'categories-sortable-tbody divide-y divide-[#F0EBE3]',
            td: 'py-3.5 text-sm text-[#1C1917]',
          }"
        >
          <template #drag-cell="{ row }">
            <AdminDragHandle :enabled="canReorder" :label="row.original.name" />
          </template>
          <template #name-cell="{ row }">
            <UBadge variant="soft" class="rounded-full px-3 py-1 text-xs font-semibold" :class="getCategoryBadgeClass(row.original.name)">{{ row.original.name }}</UBadge>
          </template>
          <template #slug-cell="{ row }">
            <span class="font-mono text-xs text-[#57534E]">{{ row.original.slug }}</span>
          </template>
          <template #serviceCount-cell="{ row }">
            <span class="text-sm font-medium tabular-nums text-[#1C1917]">{{ row.original.serviceCount }} layanan</span>
          </template>
          <template #sortOrder-cell="{ row }">
            <span class="tabular-nums text-[#57534E]">#{{ row.original.sortOrder }}</span>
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
          <div class="flex items-start justify-between gap-2">
            <div class="space-y-1">
              <UBadge variant="soft" class="rounded-full px-3 py-1 text-xs font-semibold" :class="getCategoryBadgeClass(item.name)">{{ item.name }}</UBadge>
              <p class="font-mono text-xs text-[#57534E]">{{ item.slug }} · {{ item.serviceCount }} layanan</p>
            </div>
            <span class="text-xs tabular-nums text-[#57534E]">Urutan #{{ item.sortOrder }}</span>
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

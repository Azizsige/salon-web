<script setup lang="ts">
import type { AdminStaff } from '../../../../../../shared/types/admin'

const props = defineProps<{
  items: AdminStaff[]
  canReorder: boolean
  showAddCard: boolean
}>()

const emit = defineEmits<{
  create: []
  edit: [item: AdminStaff]
  delete: [item: AdminStaff]
  toggleActive: [item: AdminStaff]
  move: [oldIndex: number, newIndex: number]
}>()

const gridRef = ref<HTMLElement | null>(null)
useTableSortable(gridRef, toRef(props, 'canReorder'), (from, to) => emit('move', from, to), 'li[data-sortable-card]')
</script>

<template>
  <div class="space-y-3">
    <p class="text-xs text-[#57534E]">
      Seret ikon di kiri atas kartu untuk mengubah urutan saat mode Urutan tampil aktif, atau gunakan menu titik tiga. Stylist yang disembunyikan tidak tampil di halaman publik.
    </p>

    <ul ref="gridRef" class="staff-sortable-grid grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <li v-if="showAddCard" data-static-card class="min-h-56">
        <button
          type="button"
          class="flex h-full min-h-56 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#D6CFC3] bg-transparent p-6 text-sm font-semibold text-[#57534E] transition-colors hover:border-[#BE185D] hover:bg-white hover:text-[#1C1917]"
          @click="emit('create')"
        >
          <UIcon name="i-heroicons-plus" aria-hidden="true" class="h-6 w-6" />
          <span>Tambah stylist</span>
        </button>
      </li>

      <li v-for="(member, idx) in items" :key="member.id" data-sortable-card class="min-h-56">
        <AdminStaffCard
          :member="member"
          :can-reorder="canReorder"
          :can-move-up="canReorder && idx > 0"
          :can-move-down="canReorder && idx < items.length - 1"
          @edit="emit('edit', member)"
          @toggle-active="emit('toggleActive', member)"
          @move-up="emit('move', idx, idx - 1)"
          @move-down="emit('move', idx, idx + 1)"
          @delete="emit('delete', member)"
        />
      </li>
    </ul>
  </div>
</template>

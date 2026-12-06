<script setup lang="ts">
import type { AdminGalleryItem } from '../../../../../../shared/types/admin'

const props = defineProps<{
  items: AdminGalleryItem[]
  canReorder: boolean
  showAddCard: boolean
}>()

const emit = defineEmits<{
  create: []
  edit: [item: AdminGalleryItem]
  delete: [item: AdminGalleryItem]
  toggleActive: [item: AdminGalleryItem]
  move: [oldIndex: number, newIndex: number]
}>()

const gridRef = ref<HTMLElement | null>(null)
useTableSortable(gridRef, toRef(props, 'canReorder'), (from, to) => emit('move', from, to), 'li[data-sortable-card]')
</script>

<template>
  <div class="space-y-3">
    <p class="text-xs text-[#57534E]">
      Seret ikon di kiri atas foto untuk mengubah urutan tampil saat semua filter nonaktif, atau gunakan menu titik tiga. Foto yang disembunyikan tidak tampil di halaman salon.
    </p>

    <ul ref="gridRef" class="gallery-sortable-grid grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-if="showAddCard" data-static-card>
        <button
          type="button"
          class="flex aspect-4/5 h-full min-h-72 w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#D6CFC3] bg-transparent p-6 text-sm font-semibold text-[#57534E] transition-colors hover:border-[#BE185D] hover:bg-white hover:text-[#1C1917]"
          @click="emit('create')"
        >
          <UIcon name="i-heroicons-plus" aria-hidden="true" class="h-6 w-6" />
          <span>Unggah foto</span>
        </button>
      </li>

      <li v-for="(item, idx) in items" :key="item.id" data-sortable-card>
        <AdminGalleryCard
          :item="item"
          :can-reorder="canReorder"
          :can-move-up="canReorder && idx > 0"
          :can-move-down="canReorder && idx < items.length - 1"
          @edit="emit('edit', item)"
          @toggle-active="emit('toggleActive', item)"
          @move-up="emit('move', idx, idx - 1)"
          @move-down="emit('move', idx, idx + 1)"
          @delete="emit('delete', item)"
        />
      </li>
    </ul>
  </div>
</template>

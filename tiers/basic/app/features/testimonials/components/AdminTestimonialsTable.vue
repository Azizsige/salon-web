<script setup lang="ts">
import type { TableColumn } from '@nuxt/ui'
import type { AdminTestimonial } from '../../../../../../shared/types/admin'
import { formatReviewDate, getAvatarTintClass, getSourceBadgeClass, getTestimonialInitials } from '../utils/testimonialDisplay'

const props = defineProps<{ items: AdminTestimonial[], canReorder: boolean, featuredCount: number, maxFeatured: number }>()
const emit = defineEmits<{ edit: [item: AdminTestimonial], toggleActive: [item: AdminTestimonial], toggleFeatured: [item: AdminTestimonial], move: [oldIndex: number, newIndex: number], delete: [item: AdminTestimonial] }>()

const tableRef = ref<{ tableRef?: HTMLTableElement | null } | null>(null)
const tbodyEl = computed(() => tableRef.value?.tableRef?.querySelector('tbody') ?? null)
useTableSortable(tbodyEl, toRef(props, 'canReorder'), (from, to) => emit('move', from, to))

const columns: TableColumn<AdminTestimonial>[] = [
  { id: 'drag', header: '', meta: { class: { th: 'w-10 px-2', td: 'w-10 px-2' } } },
  { accessorKey: 'customerName', header: 'Pelanggan' },
  { accessorKey: 'rating', header: 'Rating', meta: { class: { th: 'w-28', td: 'w-28' } } },
  { accessorKey: 'content', header: 'Ulasan' },
  { accessorKey: 'source', header: 'Sumber', meta: { class: { th: 'w-44', td: 'w-44' } } },
  { accessorKey: 'isActive', header: 'Tampil', meta: { class: { th: 'w-40', td: 'w-40' } } },
  { id: 'actions', header: '', meta: { class: { th: 'w-14 text-right', td: 'w-14 text-right' } } },
]
const tableMeta = { class: { tr: (row: { original: AdminTestimonial }) => !row.original.isActive ? 'bg-[#FAF8F5]' : 'hover:bg-[#FCFBF8]' } }
</script>

<template>
  <div class="space-y-2.5">
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
      <span>Seret ikon di kiri untuk mengubah urutan saat mode Urutan tampil aktif.</span>
      <span>Unggulan di beranda: <strong class="tabular-nums text-[#1C1917]">{{ featuredCount }} dari {{ maxFeatured }}</strong></span>
    </div>
    <div class="w-full overflow-hidden rounded-2xl border border-[#E7E2D9] bg-white">
      <div class="hidden md:block">
        <UTable ref="tableRef" :data="items" :columns="columns" :meta="tableMeta" :get-row-id="row => row.id" :ui="{ root: 'w-full', base: 'w-full', th: 'text-xs font-semibold text-[#57534E]', td: 'text-[#1C1917] align-middle' }">
          <template #drag-cell="{ row }">
            <AdminDragHandle :enabled="canReorder" :label="row.original.customerName" />
          </template>

          <template #customerName-cell="{ row }">
            <div class="flex max-w-52 items-center gap-3">
              <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold" :class="getAvatarTintClass(row.original.customerName)">{{ getTestimonialInitials(row.original.customerName) }}</span>
              <div class="min-w-0">
                <div class="flex items-center gap-1">
                  <button type="button" class="truncate text-left text-sm font-semibold hover:text-[#BE185D]" :class="row.original.isActive ? 'text-[#1C1917]' : 'text-[#57534E]'" @click="emit('edit', row.original)">{{ row.original.customerName }}</button>
                  <UIcon v-if="row.original.isFeatured" name="i-heroicons-star-solid" title="Unggulan di beranda" aria-label="Unggulan di beranda" class="h-3.5 w-3.5 shrink-0 text-[#BE185D]" />
                </div>
                <span v-if="row.original.serviceName" class="mt-0.5 inline-block max-w-full truncate rounded-md bg-[#F5F1EA] px-2 py-0.5 text-[11px] font-semibold text-[#57534E]">{{ row.original.serviceName }}</span>
                <span v-else class="text-xs text-[#57534E]">Tanpa tag layanan</span>
              </div>
            </div>
          </template>

          <template #rating-cell="{ row }">
            <div class="flex items-center gap-0.5" :aria-label="`${row.original.rating} dari 5 bintang`">
              <UIcon v-for="n in 5" :key="n" name="i-heroicons-star-solid" aria-hidden="true" class="h-4 w-4" :class="n <= row.original.rating ? 'text-[#F59E0B]' : 'text-[#E7E2D9]'" />
            </div>
          </template>

          <template #content-cell="{ row }">
            <p class="line-clamp-2 max-w-md whitespace-normal text-sm leading-relaxed" :class="row.original.isActive ? 'text-[#1C1917]' : 'text-[#57534E]'">{{ row.original.content }}</p>
          </template>

          <template #source-cell="{ row }">
            <div class="space-y-1">
              <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold" :class="getSourceBadgeClass(row.original.source)">
                <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
                {{ row.original.source || 'Lainnya' }}
              </span>
              <div class="flex items-center gap-1.5 text-xs text-[#57534E]">
                <span>{{ formatReviewDate(row.original.reviewedAt) }}</span>
                <template v-if="row.original.sourceUrl"><span aria-hidden="true">·</span><a :href="row.original.sourceUrl" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#9D174D] underline hover:text-[#BE185D]">Lihat ↗</a></template>
              </div>
            </div>
          </template>

          <template #isActive-cell="{ row }">
            <div class="flex items-center gap-2">
              <USwitch :model-value="row.original.isActive" :disabled="row.original.isDemo" :title="row.original.isDemo ? 'Contoh demo tidak bisa ditampilkan' : undefined" :aria-label="`Tampilkan ulasan ${row.original.customerName}`" @update:model-value="emit('toggleActive', row.original)" />
              <span class="text-xs font-medium text-[#57534E]">{{ row.original.isDemo ? 'Otomatis sembunyi' : row.original.isActive ? 'Tampil' : 'Sembunyi' }}</span>
            </div>
          </template>

          <template #actions-cell="{ row }">
            <div class="flex justify-end">
              <AdminTestimonialRowMenu :item="row.original" :can-move-up="canReorder && row.index > 0" :can-move-down="canReorder && row.index < items.length - 1" @edit="emit('edit', row.original)" @toggle-featured="emit('toggleFeatured', row.original)" @move-up="emit('move', row.index, row.index - 1)" @move-down="emit('move', row.index, row.index + 1)" @delete="emit('delete', row.original)" />
            </div>
          </template>
        </UTable>
      </div>

      <AdminTestimonialsMobileList :items="items" :can-reorder="canReorder" @edit="(t) => emit('edit', t)" @toggle-active="(t) => emit('toggleActive', t)" @toggle-featured="(t) => emit('toggleFeatured', t)" @move="(a, b) => emit('move', a, b)" @delete="(t) => emit('delete', t)" />
    </div>
  </div>
</template>

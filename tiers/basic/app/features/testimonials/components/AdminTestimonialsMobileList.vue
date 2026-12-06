<script setup lang="ts">
import type { AdminTestimonial } from '../../../../../../shared/types/admin'
import { formatReviewDate, getAvatarTintClass, getSourceBadgeClass, getTestimonialInitials } from '../utils/testimonialDisplay'

defineProps<{ items: AdminTestimonial[], canReorder: boolean }>()

const emit = defineEmits<{
  edit: [item: AdminTestimonial]
  toggleActive: [item: AdminTestimonial]
  toggleFeatured: [item: AdminTestimonial]
  move: [oldIndex: number, newIndex: number]
  delete: [item: AdminTestimonial]
}>()
</script>

<template>
  <ul class="divide-y divide-[#F0EBE3] md:hidden">
    <li v-for="(item, idx) in items" :key="item.id" class="space-y-3 p-4" :class="!item.isActive ? 'bg-[#FAF8F5]' : ''">
      <div class="flex items-start justify-between gap-3">
        <div class="flex min-w-0 items-center gap-3">
          <span class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold" :class="getAvatarTintClass(item.customerName)">
            {{ getTestimonialInitials(item.customerName) }}
          </span>
          <div class="min-w-0">
            <div class="flex items-center gap-1">
              <p class="truncate text-sm font-semibold text-[#1C1917]">{{ item.customerName }}</p>
              <UIcon v-if="item.isFeatured" name="i-heroicons-star-solid" aria-label="Unggulan di beranda" class="h-3.5 w-3.5 shrink-0 text-[#BE185D]" />
            </div>
            <span v-if="item.serviceName" class="mt-0.5 inline-block max-w-full truncate rounded-md bg-[#F5F1EA] px-2 py-0.5 text-[11px] font-semibold text-[#57534E]">
              {{ item.serviceName }}
            </span>
            <p v-else class="text-xs text-[#57534E]">Tanpa tag layanan</p>
          </div>
        </div>
        <AdminTestimonialRowMenu :item="item" :can-move-up="canReorder && idx > 0" :can-move-down="canReorder && idx < items.length - 1" @edit="emit('edit', item)" @toggle-featured="emit('toggleFeatured', item)" @move-up="emit('move', idx, idx - 1)" @move-down="emit('move', idx, idx + 1)" @delete="emit('delete', item)" />
      </div>

      <div class="flex items-center gap-0.5" :aria-label="`${item.rating} dari 5 bintang`">
        <UIcon v-for="n in 5" :key="n" name="i-heroicons-star-solid" aria-hidden="true" class="h-4 w-4" :class="n <= item.rating ? 'text-[#F59E0B]' : 'text-[#E7E2D9]'" />
      </div>

      <p class="line-clamp-3 text-sm leading-relaxed text-[#57534E]">{{ item.content }}</p>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div class="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
          <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold" :class="getSourceBadgeClass(item.source)">
            <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {{ item.source || 'Lainnya' }}
          </span>
          <span>{{ formatReviewDate(item.reviewedAt) }}</span>
          <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#9D174D] underline">Lihat ↗</a>
        </div>

        <div class="flex items-center gap-2">
          <USwitch :model-value="item.isActive" :disabled="item.isDemo" :aria-label="`Tampilkan ulasan ${item.customerName}`" @update:model-value="emit('toggleActive', item)" />
          <span class="text-xs font-medium text-[#57534E]">{{ item.isDemo ? 'Otomatis sembunyi' : item.isActive ? 'Tampil' : 'Sembunyi' }}</span>
        </div>
      </div>
    </li>
  </ul>
</template>

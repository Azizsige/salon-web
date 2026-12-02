<script setup lang="ts">
import type { PublicGalleryItem } from '../../../../../../shared/types/publicLanding'

defineProps<{
  item: PublicGalleryItem
  featured?: boolean
}>()

const emit = defineEmits<{ select: [item: PublicGalleryItem] }>()
</script>

<template>
  <button
    type="button"
    class="group relative block w-full overflow-hidden rounded-sm border border-[#2E2824] bg-[#221D1A] text-left"
    :aria-label="`Perbesar foto galeri: ${item.caption || item.serviceName || 'Hasil kerja salon'}`"
    @click="emit('select', item)"
  >
    <img
      :src="item.imageUrl"
      :alt="item.caption || item.serviceName || 'Foto hasil kerja salon'"
      width="900"
      height="1200"
      loading="lazy"
      decoding="async"
      class="aspect-3/4 h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    >
    <div
      class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171412]/92 via-[#171412]/50 to-transparent"
      :class="featured ? 'p-6 pt-16' : 'p-5 pt-14'"
    >
      <p v-if="item.serviceName" class="text-xs font-semibold tracking-wider text-primary-300 uppercase">
        {{ item.serviceName }}
      </p>
      <p v-if="item.caption" class="mt-1.5 leading-relaxed text-[#FAF7F2]" :class="featured ? 'text-sm' : 'text-xs'">
        {{ item.caption }}
      </p>
    </div>
  </button>
</template>

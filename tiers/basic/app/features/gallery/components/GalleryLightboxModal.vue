<script setup lang="ts">
import type { PublicGalleryItem } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{
  item: PublicGalleryItem | null
  whatsappNumber?: string
  salonName?: string
}>()

const emit = defineEmits<{ close: [] }>()

const open = computed({
  get: () => props.item !== null,
  set: (value: boolean) => {
    if (!value) emit('close')
  },
})

const waUrl = computed(() => {
  if (!props.whatsappNumber || !props.item) return ''
  const topic = props.item.serviceName || 'gaya rambut di galeri'
  return buildWhatsAppUrl(
    props.whatsappNumber,
    `Halo ${props.salonName || 'Studio'}, saya tertarik dengan hasil ${topic} dari galeri.`,
  )
})
</script>

<template>
  <UModal v-model:open="open" :title="item?.serviceName || 'Detail Lookbook Studio'">
    <template #body>
      <div v-if="item" class="space-y-4">
        <img
          :src="item.imageUrl"
          :alt="item.caption || item.serviceName || 'Detail hasil kerja salon'"
          width="900"
          height="1200"
          class="aspect-3/4 h-auto w-full rounded-sm border border-[#E5DDD2] object-cover"
        >
        <p v-if="item.caption" class="text-sm leading-relaxed text-[#44403C]">
          {{ item.caption }}
        </p>
        <div class="flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE2D7] pt-3">
          <p v-if="item.staffName" class="text-xs font-medium text-[#57534E]">
            Stylist: {{ item.staffName }}
          </p>
          <a
            v-if="waUrl"
            :href="waUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center rounded-sm bg-primary-700 px-4 text-xs font-medium text-white hover:bg-primary-800"
          >
            Tanya Gaya Ini via WhatsApp
          </a>
        </div>
      </div>
    </template>
  </UModal>
</template>

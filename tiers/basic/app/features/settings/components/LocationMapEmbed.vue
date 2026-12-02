<script setup lang="ts">
const props = defineProps<{
  embedUrl: string | null
  linkUrl: string | null
  salonName: string
  address: string
}>()

const triggerEl = ref<HTMLButtonElement | null>(null)
const mapLoaded = ref(false)

onMounted(() => {
  if (!props.embedUrl || !triggerEl.value) return
  const trigger = useScriptTriggerElement({
    trigger: ['click', 'pointerdown'],
    el: triggerEl,
  })
  if (trigger === 'onNuxtReady') {
    mapLoaded.value = true
    return
  }
  trigger.then(() => {
    mapLoaded.value = true
  })
})
</script>

<template>
  <div class="overflow-hidden rounded-sm border border-[#DFD7CB] bg-[#EFE9DF]">
    <div class="relative aspect-16/10 w-full">
      <iframe
        v-if="embedUrl && mapLoaded"
        :src="embedUrl"
        :title="`Peta lokasi ${salonName}`"
        width="800"
        height="500"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        class="h-full w-full border-0"
      />
      <div
        v-else
        class="flex h-full w-full flex-col items-center justify-center gap-5 p-6 text-center sm:p-10"
      >
        <div class="flex h-12 w-12 items-center justify-center rounded-full border border-[#171412]/25 bg-white text-[#171412]" aria-hidden="true">
          <svg viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 21s7-5.686 7-11a7 7 0 1 0-14 0c0 5.314 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
        </div>

        <div class="max-w-sm space-y-1.5">
          <p class="font-serif text-2xl font-medium text-[#171412]">
            {{ salonName }}
          </p>
          <p class="text-sm leading-relaxed text-[#44403C]">
            {{ address }}
          </p>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-3">
          <button
            v-if="embedUrl"
            ref="triggerEl"
            type="button"
            class="min-h-11 rounded-sm bg-[#171412] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-primary-700"
            @click="mapLoaded = true"
          >
            Muat Peta Interaktif
          </button>
          <a
            v-if="linkUrl"
            :href="linkUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center rounded-sm border border-[#57534E] bg-white px-5 text-sm font-medium text-[#171412] transition-colors hover:bg-[#FAF7F2]"
          >
            Buka di Google Maps
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

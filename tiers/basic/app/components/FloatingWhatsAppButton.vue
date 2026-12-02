<script setup lang="ts">
const props = defineProps<{
  phone: string
  salonName: string
}>()

const waUrl = computed(() =>
  buildWhatsAppUrl(
    props.phone,
    `Halo ${props.salonName}, saya ingin bertanya tentang layanan dan jadwal yang tersedia.`,
  ),
)
</script>

<template>
  <a
    v-if="waUrl"
    :href="waUrl"
    target="_blank"
    rel="noopener noreferrer"
    :aria-label="`Hubungi ${salonName} melalui WhatsApp`"
    class="fixed right-4 bottom-4 z-30 inline-flex min-h-12 min-w-12 items-center justify-center gap-2 rounded-full bg-primary-700 px-4 text-sm font-medium text-white shadow-md transition-colors hover:bg-primary-800 active:bg-primary-900 sm:right-6 sm:bottom-6 sm:px-5"
  >
    <svg viewBox="0 0 24 24" class="h-5 w-5 shrink-0 fill-current" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.2h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 19.05 4.9 9.82 9.82 0 0 0 12.04 2Zm5.76 14.07c-.24.68-1.42 1.3-1.97 1.38-.51.08-1.15.11-1.86-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.3-5.07-4.5-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37h.58c.18 0 .43-.07.68.52.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.28 1.67 2.08 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.12.65-.07.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.35.08.13.08.73-.16 1.4Z" />
    </svg>
    <span class="hidden sm:inline">Chat WhatsApp</span>
  </a>
</template>

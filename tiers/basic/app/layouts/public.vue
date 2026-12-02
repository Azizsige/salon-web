<script setup lang="ts">
const { data } = await usePublicLanding()
const settings = computed(() => data.value?.settings ?? null)
</script>

<template>
  <div class="flex min-h-dvh flex-col bg-[#FAF7F2] text-[#171412]">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#171412] focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
    >
      Langsung ke konten utama
    </a>

    <PublicHeader :settings="settings" />

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <PublicFooter :settings="settings" />

    <FloatingWhatsAppButton
      v-if="settings?.whatsappNumber"
      :phone="settings.whatsappNumber"
      :salon-name="settings.salonName"
    />
  </div>
</template>

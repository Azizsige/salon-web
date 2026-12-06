<script setup lang="ts">
import type { AccordionItem } from '@nuxt/ui'

const emit = defineEmits<{ contact: [] }>()

const faqItems: AccordionItem[] = [
  {
    label: 'Bagaimana cara melakukan upgrade?',
    content: 'Klik Ajukan Upgrade, lengkapi nama salon dan catatan singkat, lalu kirim permintaan. Pengelola akan menghubungi Anda mengenai proses aktivasi Paket Standard.',
  },
  {
    label: 'Kapan Paket Standard mulai aktif?',
    content: 'Paket aktif setelah permintaan disetujui dan pengelola mengaktifkan layer Standard serta menjalankan migrasi database pada instalasi salon Anda.',
  },
  {
    label: 'Apakah data salon saya akan hilang setelah upgrade?',
    content: 'Tidak. Seluruh layanan, kategori, stylist, galeri, testimoni, dan pengaturan situs yang sudah Anda buat tetap tersimpan aman tanpa perlu input ulang.',
  },
  {
    label: 'Apakah saya bisa kembali ke Paket Basic?',
    content: 'Hubungi pengelola untuk mendiskusikan penyesuaian paket yang paling sesuai dengan kebutuhan operasional salon Anda.',
  },
]
</script>

<template>
  <section class="space-y-3">
    <div class="flex items-center gap-2">
      <UIcon name="i-lucide-circle-help" aria-hidden="true" class="h-5 w-5 text-[#BE185D]" />
      <h2 class="text-lg font-bold text-[#1C1917]">Pertanyaan Umum</h2>
    </div>

    <div class="rounded-2xl border border-[#E7E2D9] bg-white px-4 py-1">
      <UAccordion
        :items="faqItems"
        type="single"
        collapsible
        trailing-icon="i-lucide-chevron-down"
        :ui="{
          item: 'border-b border-[#F0EBE3] last:border-b-0',
          trigger: 'py-3.5 text-sm font-semibold text-[#1C1917] hover:text-[#9D174D]',
          body: 'pb-4 text-xs leading-relaxed text-[#57534E]',
          trailingIcon: 'h-4 w-4 text-[#57534E]',
        }"
      />
    </div>

    <button
      type="button"
      class="flex w-full items-center gap-3 rounded-2xl border border-[#FBCFE8] bg-[#FDF2F8] p-4 text-left transition-colors hover:border-[#F9A8D4]"
      @click="emit('contact')"
    >
      <UIcon name="i-lucide-headset" aria-hidden="true" class="h-7 w-7 shrink-0 text-[#BE185D]" />
      <div class="min-w-0 flex-1">
        <p class="text-sm font-semibold text-[#1C1917]">Butuh bantuan?</p>
        <p class="text-xs text-[#57534E]">Hubungi pengelola untuk informasi lebih lanjut.</p>
      </div>
      <UIcon name="i-lucide-chevron-right" aria-hidden="true" class="h-4 w-4 shrink-0 text-[#BE185D]" />
    </button>
  </section>
</template>

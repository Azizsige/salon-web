<script setup lang="ts">
const emit = defineEmits<{ request: [] }>()

const highlights = [
  { title: 'Jam Operasional & Hari Libur', desc: 'Atur jam buka, istirahat, dan tanggal libur khusus.' },
  { title: 'Booking per Stylist', desc: 'Kelola booking dan jadwal masing-masing stylist.' },
  { title: 'Cek Slot Kosong Otomatis', desc: 'Hindari booking pada jadwal yang sudah terisi.' },
  { title: 'Dashboard Ringkas', desc: 'Pantau aktivitas dan performa salon dengan mudah.' },
]
</script>

<template>
  <section class="relative overflow-hidden rounded-2xl border border-[#F9A8D4] bg-gradient-to-br from-white via-[#FFF7FB] to-[#FFEDF6] p-5 sm:p-7">
    <div aria-hidden="true" class="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-[#FCE7F3]/70 blur-2xl" />

    <div class="relative grid items-center gap-6 lg:grid-cols-[1.5fr_0.6fr]">
      <div>
        <span class="inline-flex items-center gap-1.5 rounded-full bg-[#FCE7F3] px-3 py-1 text-xs font-semibold text-[#9D174D]">
          <UIcon name="i-lucide-star" aria-hidden="true" class="h-3.5 w-3.5" />
          <span>REKOMENDASI UPGRADE</span>
        </span>
        <h2 class="mt-3 text-2xl font-bold tracking-tight text-[#1C1917] sm:text-3xl">Paket Standard</h2>
        <p class="mt-1 text-sm text-[#57534E]">Kelola salon dengan fitur operasional dan penjadwalan yang lebih lengkap.</p>

        <div class="mt-4 flex flex-wrap items-baseline gap-2">
          <span class="text-2xl font-bold text-[#9D174D] sm:text-3xl">Penawaran Paket Standard</span>
          <span class="text-xs font-medium text-[#57534E]">aktivasi per instalasi salon</span>
        </div>

        <div class="my-5 h-px bg-[#FBCFE8]" />

        <div class="grid gap-x-6 gap-y-4 sm:grid-cols-2">
          <div v-for="item in highlights" :key="item.title" class="flex gap-3">
            <UIcon name="i-lucide-check-circle-2" aria-hidden="true" class="mt-0.5 h-5 w-5 shrink-0 text-[#BE185D]" />
            <div>
              <p class="text-sm font-semibold text-[#1C1917]">{{ item.title }}</p>
              <p class="mt-0.5 text-xs leading-relaxed text-[#57534E]">{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="hidden justify-center lg:flex" aria-hidden="true">
        <div class="flex h-44 w-44 items-center justify-center rounded-full bg-[#FCE7F3]/80 text-[#BE185D]">
          <UIcon name="i-lucide-calendar-clock" class="h-24 w-24" />
        </div>
      </div>
    </div>

    <div class="relative mt-6 flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
      <UButton
        type="button"
        color="primary"
        icon="i-lucide-rocket"
        trailing-icon="i-lucide-arrow-right"
        class="min-h-12 justify-center rounded-xl bg-gradient-to-r from-[#BE185D] to-[#9D174D] px-6 text-sm font-semibold text-white hover:from-[#9D174D] hover:to-[#831843]"
        @click="emit('request')"
      >
        Ajukan Upgrade ke Standard
      </UButton>
      <p class="flex items-center gap-2 text-xs text-[#57534E]">
        <UIcon name="i-lucide-info" aria-hidden="true" class="h-4 w-4 shrink-0" />
        <span>Permintaan akan ditinjau pengelola sebelum paket diaktifkan.</span>
      </p>
    </div>
  </section>
</template>

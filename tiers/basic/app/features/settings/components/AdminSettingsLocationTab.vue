<script setup lang="ts">
import type { SettingsFormState } from '../utils/settingsForm'

const state = defineModel<SettingsFormState>({ required: true })
defineProps<{ errors: Record<string, string> }>()

const timezoneOptions = [
  { label: 'WIB (Asia/Jakarta)', value: 'Asia/Jakarta' },
  { label: 'WITA (Asia/Makassar)', value: 'Asia/Makassar' },
  { label: 'WIT (Asia/Jayapura)', value: 'Asia/Jayapura' },
]
</script>

<template>
  <section class="space-y-5 rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
    <div>
      <label for="sf-address" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">
        Alamat lengkap <span class="text-[#B91C1C]">*</span>
      </label>
      <UTextarea id="sf-address" v-model="state.address" :rows="2" placeholder="Nama jalan, nomor, kecamatan, kota" class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
      <p v-if="errors.address" class="mt-1 text-xs text-[#B91C1C]">{{ errors.address }}</p>
    </div>

    <div>
      <label for="sf-mapsLinkUrl" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">
        Tautan Google Maps <span class="font-normal text-[#57534E]">(opsional)</span>
      </label>
      <UInput id="sf-mapsLinkUrl" v-model="state.mapsLinkUrl" type="url" placeholder="https://maps.app.goo.gl/..." class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
      <p class="mt-1.5 text-xs text-[#57534E]">Dipakai untuk tombol "Petunjuk arah" di halaman salon.</p>
      <p v-if="errors.mapsLinkUrl" class="mt-1 text-xs text-[#B91C1C]">{{ errors.mapsLinkUrl }}</p>
    </div>

    <div id="sf-openingHoursText">
      <AdminOpeningHoursField v-model="state.openingHoursText" />
    </div>

    <div class="relative overflow-hidden rounded-2xl border border-dashed border-[#D6CFC3] bg-[#FAF8F4]">
      <div class="pointer-events-none select-none p-4 opacity-55 blur-[2.5px]" aria-hidden="true">
        <p class="text-sm font-semibold text-[#1C1917]">Jam operasional per hari</p>
        <p class="mt-2 text-xs leading-7 text-[#57534E]">Senin · Tutup<br>Selasa · 09.00 - 20.00<br>Rabu · 09.00 - 20.00</p>
      </div>
      <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FAF8F4]/70 p-4 text-center">
        <UBadge class="rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">Standard</UBadge>
        <p class="text-sm font-semibold text-[#1C1917]">Jam operasional per hari</p>
        <UButton to="/admin/upgrade" size="xs" variant="outline" color="neutral" class="min-h-9 rounded-xl border-[#E7E2D9] bg-white px-3.5 text-xs font-semibold text-[#1C1917] hover:bg-[#F7F5F1]">
          Lihat paket Standard
        </UButton>
      </div>
    </div>

    <details class="rounded-xl border border-[#E7E2D9] bg-[#FAF8F4] px-4 py-3">
      <summary class="cursor-pointer text-sm font-semibold text-[#1C1917]">Lanjutan</summary>
      <div class="mt-4 space-y-4">
        <div>
          <label for="sf-timezone" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">Zona waktu salon</label>
          <USelect id="sf-timezone" v-model="state.timezone" :items="timezoneOptions" value-key="value" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
        </div>
        <div>
          <label for="sf-mapsEmbedUrl" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">URL embed Google Maps <span class="font-normal text-[#57534E]">(opsional)</span></label>
          <UInput id="sf-mapsEmbedUrl" v-model="state.mapsEmbedUrl" type="url" placeholder="https://www.google.com/maps?q=...&output=embed" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
          <p class="mt-1 text-xs text-[#57534E]">Gunakan URL src dari menu Bagikan &gt; Sematkan peta di Google Maps.</p>
          <p v-if="errors.mapsEmbedUrl" class="mt-1 text-xs text-[#B91C1C]">{{ errors.mapsEmbedUrl }}</p>
        </div>
      </div>
    </details>
  </section>
</template>

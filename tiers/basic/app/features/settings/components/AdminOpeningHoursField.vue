<script setup lang="ts">
const model = defineModel<string>({ default: '' })
</script>

<template>
  <UFormField
    label="Jam buka (teks)"
    name="openingHoursText"
    hint="Ditampilkan di bagian lokasi halaman publik. Di Paket Standard, kolom ini diganti jam operasional terstruktur."
  >
    <UTextarea
      v-model="model"
      :rows="2"
      placeholder="Misal: Selasa - Minggu, 09.00 - 20.00 WIB (Senin tutup)"
      class="w-full"
    />
  </UFormField>
</template>

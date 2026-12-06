<script setup lang="ts">
const rows = [
  { label: 'Daftar Booking', basic: true, standard: true },
  { label: 'Layanan & Kategori', basic: true, standard: true },
  { label: 'Stylist', basic: true, standard: true },
  { label: 'Galeri & Testimoni', basic: true, standard: true },
  { label: 'Jam Operasional Terstruktur', basic: false, standard: true },
  { label: 'Cek Slot Booking Otomatis', basic: false, standard: true },
  { label: 'Booking per Stylist', basic: false, standard: true },
  { label: 'Dashboard Ringkas', basic: false, standard: true },
]
</script>

<template>
  <section class="space-y-3">
    <div class="flex items-center gap-2">
      <UIcon name="i-lucide-scale" aria-hidden="true" class="h-5 w-5 text-[#BE185D]" />
      <h2 class="text-lg font-bold text-[#1C1917]">Perbandingan Paket</h2>
    </div>

    <div class="overflow-x-auto rounded-2xl border border-[#E7E2D9] bg-white">
      <table class="w-full min-w-[460px] text-sm">
        <thead>
          <tr class="border-b border-[#E7E2D9] bg-[#FAF8F4]">
            <th class="p-3.5 text-left text-xs font-semibold text-[#57534E]">Fitur</th>
            <th class="w-28 p-3.5 text-center text-xs font-semibold text-[#57534E]">Basic</th>
            <th class="w-32 bg-[#FDF2F8] p-3.5 text-center text-xs font-semibold text-[#9D174D]">Standard</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-[#F0EBE3]">
          <tr v-for="row in rows" :key="row.label">
            <td class="p-3.5 font-medium text-[#1C1917]">{{ row.label }}</td>
            <td class="p-3.5 text-center">
              <UIcon v-if="row.basic" name="i-lucide-check" aria-label="Tersedia" class="mx-auto h-4 w-4 text-emerald-700" />
              <span v-else class="text-xs font-semibold text-[#57534E]" aria-label="Tidak tersedia">-</span>
            </td>
            <td class="bg-[#FDF2F8]/50 p-3.5 text-center">
              <UIcon v-if="row.standard" name="i-lucide-check" aria-label="Tersedia" class="mx-auto h-4 w-4 text-emerald-700" />
              <span v-else class="text-xs font-semibold text-[#57534E]" aria-label="Tidak tersedia">-</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

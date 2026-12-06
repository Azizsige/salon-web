<script setup lang="ts">
defineProps<{ isStandard: boolean }>()
</script>

<template>
  <section class="rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
    <div class="grid items-center gap-5 md:grid-cols-[1.5fr_1fr_1fr]">
      <div class="flex items-center gap-4">
        <span class="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#FDF2F8] text-[#BE185D]">
          <UIcon name="i-lucide-package" aria-hidden="true" class="h-8 w-8" />
        </span>
        <div class="min-w-0">
          <span class="inline-flex rounded-full border border-[#FBCFE8] bg-[#FDF2F8] px-3 py-1 text-xs font-semibold text-[#9D174D]">
            Paket Anda Saat Ini
          </span>
          <h2 class="mt-2 text-2xl font-bold text-[#1C1917]">
            {{ isStandard ? 'Standard' : 'Basic' }}
          </h2>
          <p class="text-sm text-[#57534E]">Paket yang sedang digunakan oleh salon Anda.</p>
        </div>
      </div>

      <div class="border-[#E7E2D9] md:border-l md:pl-7">
        <p class="mb-1 text-sm text-[#57534E]">Status Paket</p>
        <p class="flex items-center gap-2 text-sm font-bold text-[#1C1917]">
          <span class="h-2.5 w-2.5 rounded-full bg-emerald-600" aria-hidden="true" />
          <span>Aktif</span>
        </p>
      </div>

      <div class="border-[#E7E2D9] md:border-l md:pl-7">
        <p class="mb-1 text-sm text-[#57534E]">Fitur Standard</p>
        <p class="text-sm font-bold text-[#1C1917]">
          {{ isStandard ? 'Tersedia penuh' : 'Belum tersedia' }}
        </p>
      </div>
    </div>
  </section>
</template>

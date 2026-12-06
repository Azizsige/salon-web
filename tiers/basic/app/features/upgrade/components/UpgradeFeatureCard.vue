<script setup lang="ts">
import type { UpgradeFeatureInfo } from '../composables/useUpgradeCatalog'

defineProps<{ feature: UpgradeFeatureInfo }>()
const emit = defineEmits<{ learnUpgrade: [] }>()
</script>

<template>
  <section class="rounded-2xl border border-[#E7E2D9] bg-white p-5 shadow-[0_2px_12px_rgba(30,20,20,0.025)] sm:p-8">
    <div class="flex flex-col gap-5 sm:flex-row sm:items-center">
      <div class="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#FDF2F8] text-[#BE185D] sm:h-24 sm:w-24">
        <UIcon :name="feature.icon" aria-hidden="true" class="h-10 w-10 sm:h-12 sm:w-12" />
      </div>
      <div class="min-w-0">
        <div class="mb-2 flex flex-wrap items-center gap-2">
          <span class="rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#92400E] uppercase">
            Terkunci di Basic
          </span>
          <span class="text-xs font-medium text-[#57534E]">Paket Standard</span>
        </div>
        <h2 class="text-xl font-semibold tracking-tight text-[#1C1917] sm:text-2xl">
          {{ feature.headline }}
        </h2>
        <p class="mt-2 max-w-3xl text-sm leading-6 text-[#57534E]">
          {{ feature.summary }}
        </p>
      </div>
    </div>

    <div class="my-7 border-t border-[#F0EBE3]" />

    <div class="mb-4 flex items-center gap-2">
      <UIcon name="i-lucide-scale" aria-hidden="true" class="h-5 w-5 text-[#BE185D]" />
      <h3 class="text-base font-semibold text-[#1C1917]">Perbedaan Paket</h3>
    </div>

    <div class="grid gap-3 md:grid-cols-2">
      <div class="rounded-xl border border-[#E7E2D9] bg-[#FAF8F4] p-4 sm:p-5">
        <span class="inline-flex rounded-full bg-[#E7E2D9] px-3 py-1 text-xs font-semibold text-[#1C1917]">Basic</span>
        <p class="mt-3 text-sm font-semibold text-[#1C1917]">{{ feature.basicTitle }}</p>
        <p class="mt-1 text-xs leading-5 text-[#57534E]">{{ feature.basicNote }}</p>
      </div>

      <div class="rounded-xl border border-[#FBCFE8] bg-[#FDF2F8]/70 p-4 sm:p-5">
        <span class="inline-flex rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-1 text-xs font-semibold text-[#92400E]">Standard</span>
        <p class="mt-3 text-sm font-semibold text-[#1C1917]">{{ feature.standardTitle }}</p>
        <p class="mt-1 text-xs leading-5 text-[#57534E]">{{ feature.standardNote }}</p>
      </div>
    </div>

    <div class="mt-6 rounded-xl bg-gradient-to-r from-[#BE185D] to-[#A21CAF] p-4 text-white sm:flex sm:items-center sm:justify-between sm:gap-5 sm:px-6">
      <div class="mb-3 sm:mb-0">
        <p class="font-semibold">Butuh fitur ini untuk salon Anda?</p>
        <p class="mt-1 text-xs text-pink-100">Lihat informasi upgrade untuk mengetahui cara mendapatkan akses Paket Standard.</p>
      </div>
      <UButton type="button" color="neutral" variant="solid" trailing-icon="i-lucide-arrow-right" class="min-h-11 w-full justify-center rounded-xl bg-white px-4 text-sm font-semibold text-[#9D174D] shadow-xs hover:bg-[#FDF2F8] sm:w-auto" @click="emit('learnUpgrade')">
        Pelajari Upgrade
      </UButton>
    </div>

    <p class="mt-3 flex items-center justify-center gap-2 text-center text-xs text-[#57534E]">
      <UIcon name="i-lucide-lock" aria-hidden="true" class="h-3.5 w-3.5" />
      <span>Akses fitur tersedia setelah paket Standard diaktifkan.</span>
    </p>
  </section>
</template>

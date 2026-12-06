<script setup lang="ts">
defineProps<{ collapsed?: boolean }>()

const appConfig = useAppConfig()
const logoSrc = computed(() => appConfig.salonBrand?.logo || '/logo.svg')
const tierLabel = computed(() => appConfig.salonTier === 'standard' ? 'Standard' : 'Basic')
</script>

<template>
  <NuxtLink
    to="/admin"
    class="flex min-h-11 w-full items-center gap-3 rounded-xl px-1 py-0.5 text-[#1C1917] transition-colors hover:bg-[#FAF8F4]"
    :class="collapsed ? 'justify-center' : 'justify-between'"
    aria-label="Beranda Panel Admin Salon"
  >
    <div class="flex min-w-0 items-center gap-3">
      <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E2D9] bg-white p-1.5">
        <img :src="logoSrc" alt="Logo salon" width="28" height="28" class="h-full w-full object-contain">
      </div>
      <div v-if="!collapsed" class="min-w-0">
        <p class="truncate text-[15px] leading-5 font-semibold text-[#1C1917]">
          Panel Salon
        </p>
        <p class="mt-0.5 truncate text-xs text-[#57534E]">
          Kelola salon Anda
        </p>
      </div>
    </div>

    <span
      v-if="!collapsed"
      class="shrink-0 rounded-md border border-[#E7E2D9] bg-[#F7F5F1] px-2 py-1 text-[11px] font-semibold text-[#57534E]"
    >
      {{ tierLabel }}
    </span>
  </NuxtLink>
</template>

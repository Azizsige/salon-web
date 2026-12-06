<script setup lang="ts">
import type { SettingsFormState, SettingsTabKey } from '../utils/settingsForm'

defineProps<{
  percent: number
  missing: { key: keyof SettingsFormState, label: string, tab: SettingsTabKey }[]
}>()

const emit = defineEmits<{ jump: [tab: SettingsTabKey, fieldKey: keyof SettingsFormState] }>()
</script>

<template>
  <div class="rounded-2xl border border-[#E7E2D9] bg-white px-5 py-4">
    <div class="flex flex-col gap-3 md:flex-row md:items-center md:gap-4">
      <p class="shrink-0 text-sm font-semibold tabular-nums text-[#1C1917]">
        Profil {{ percent }}% lengkap
      </p>
      <div class="h-2 flex-1 overflow-hidden rounded-full bg-[#F0EBE3]" role="progressbar" :aria-valuenow="percent" aria-valuemin="0" aria-valuemax="100" aria-label="Kelengkapan profil salon">
        <div class="h-full rounded-full bg-[#BE185D] transition-[width] duration-300" :style="{ width: `${percent}%` }" />
      </div>
      <div v-if="missing.length > 0" class="flex flex-wrap gap-2">
        <UButton
          v-for="item in missing.slice(0, 3)"
          :key="item.key"
          type="button"
          size="xs"
          variant="outline"
          color="neutral"
          class="min-h-9 rounded-xl border-[#E7E2D9] bg-white px-3 text-xs font-semibold text-[#1C1917] hover:bg-[#F7F5F1]"
          @click="emit('jump', item.tab, item.key)"
        >
          + {{ item.label }}
        </UButton>
      </div>
    </div>
  </div>
</template>

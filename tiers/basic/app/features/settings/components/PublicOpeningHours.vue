<script setup lang="ts">
// Extension point: Standard tier overrides this component to read structured business_hours.
defineProps<{
  openingHoursText: string | null | undefined
  compact?: boolean
}>()
</script>

<template>
  <div data-opening-hours-tier="basic">
    <p v-if="openingHoursText" :class="compact ? 'text-sm text-[#44403C]' : 'text-sm leading-relaxed text-[#44403C]'">
      {{ openingHoursText }}
    </p>
    <p v-else class="text-sm text-[#57534E]">
      Jam operasional belum diatur.
    </p>
  </div>
</template>

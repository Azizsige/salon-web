<script setup lang="ts">
import { OverlayScrollbarsComponent } from 'overlayscrollbars-vue'
import { SALON_SCROLLBAR_OPTIONS } from '../composables/useAdminOverlayScrollbars'

const osRef = ref<InstanceType<typeof OverlayScrollbarsComponent> | null>(null)

function scrollToY(top: number) {
  const viewport = osRef.value?.osInstance()?.elements().viewport
  if (viewport) viewport.scrollTo({ top, behavior: 'smooth' })
}

defineExpose({ scrollToY })
</script>

<template>
  <OverlayScrollbarsComponent ref="osRef" defer :options="SALON_SCROLLBAR_OPTIONS">
    <slot />
  </OverlayScrollbarsComponent>
</template>

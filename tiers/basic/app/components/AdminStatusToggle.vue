<script setup lang="ts">
defineProps<{
  active: boolean
  label: string
  compact?: boolean
}>()

const emit = defineEmits<{
  toggle: []
}>()
</script>

<template>
  <button
    type="button"
    class="inline-flex items-center rounded-md border text-xs font-semibold transition-colors"
    :class="[
      compact ? 'min-h-9 px-2.5' : 'min-h-11 px-3',
      active
        ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#065F46] hover:bg-[#D1FAE5]'
        : 'border-[#E7E5E4] bg-[#FAF8F5] text-[#57534E] hover:bg-[#F5F2ED]',
    ]"
    :aria-label="`Ubah status ${label}`"
    @click="emit('toggle')"
  >
    {{ active ? 'Aktif' : 'Nonaktif' }}
  </button>
</template>

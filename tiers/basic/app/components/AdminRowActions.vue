<script setup lang="ts">
defineProps<{
  compact?: boolean
}>()

const emit = defineEmits<{
  edit: []
  delete: []
}>()
</script>

<template>
  <div class="flex items-center gap-1.5">
    <UButton
      type="button"
      size="sm"
      variant="outline"
      color="neutral"
      :class="compact ? 'min-h-9' : 'min-h-11'"
      @click="emit('edit')"
    >
      Edit
    </UButton>
    <UButton
      type="button"
      size="sm"
      variant="ghost"
      color="error"
      :class="compact ? 'min-h-9' : 'min-h-11'"
      @click="emit('delete')"
    >
      Hapus
    </UButton>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  loading: boolean
  error: string | null
  empty: boolean
  loadingLabel: string
  emptyTitle: string
  emptyDescription: string
  emptyActionLabel?: string
}>()

const emit = defineEmits<{
  retry: []
  create: []
}>()

const emptyActions = computed(() =>
  props.emptyActionLabel
    ? [{
        label: props.emptyActionLabel,
        color: 'primary' as const,
        class: 'min-h-11 bg-[#BE185D] px-5 text-white hover:bg-[#9D174D]',
        onClick: () => emit('create'),
      }]
    : [],
)
</script>

<template>
  <div v-if="loading" class="space-y-3 rounded-2xl border border-[#E7E2D9] bg-white p-6" role="status" aria-live="polite">
    <p class="text-sm font-medium text-[#57534E]">
      {{ loadingLabel }}
    </p>
    <div class="space-y-2.5">
      <USkeleton class="h-11 w-full rounded-lg bg-[#F5F2ED]" />
      <USkeleton class="h-11 w-full rounded-lg bg-[#F5F2ED]" />
      <USkeleton class="h-11 w-4/5 rounded-lg bg-[#F5F2ED]" />
    </div>
  </div>

  <UAlert
    v-else-if="error"
    color="error"
    variant="soft"
    icon="i-heroicons-exclamation-circle"
    title="Gagal memuat data"
    :description="error"
    :actions="[{ label: 'Coba Muat Ulang', color: 'error', variant: 'outline', class: 'min-h-10 bg-white', onClick: () => emit('retry') }]"
    role="alert"
  />

  <UEmpty
    v-else-if="empty"
    variant="outline"
    :title="emptyTitle"
    :description="emptyDescription"
    :actions="emptyActions"
    class="rounded-2xl border-[#E7E2D9] bg-white py-10"
  />

  <slot v-else />
</template>

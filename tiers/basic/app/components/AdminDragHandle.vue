<script setup lang="ts">
defineProps<{
  enabled: boolean
  label: string
}>()
</script>

<template>
  <span
    class="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#78716C] transition-colors"
    :class="enabled ? 'row-drag-handle cursor-grab hover:bg-[#FAF8F5] hover:text-[#1C1917] active:cursor-grabbing' : 'cursor-not-allowed opacity-35'"
    :title="enabled ? `Seret untuk mengubah urutan ${label}` : 'Ubah pilihan urutkan ke Urutan tampil untuk menggeser baris'"
    aria-hidden="true"
  >
    <svg viewBox="0 0 24 24" class="h-4 w-4" fill="currentColor" aria-hidden="true">
      <circle cx="9" cy="6" r="1.5" />
      <circle cx="15" cy="6" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="9" cy="18" r="1.5" />
      <circle cx="15" cy="18" r="1.5" />
    </svg>
  </span>
</template>

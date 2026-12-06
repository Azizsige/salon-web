<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

const props = defineProps<{
  itemLabel: string
  isActive: boolean
  canMoveUp: boolean
  canMoveDown: boolean
}>()

const emit = defineEmits<{
  edit: []
  toggleActive: []
  moveUp: []
  moveDown: []
  delete: []
}>()

const menuItems = computed<DropdownMenuItem[][]>(() => [
  [
    {
      label: props.isActive ? 'Matikan tampilan' : 'Aktifkan tampilan',
      icon: props.isActive ? 'i-heroicons-eye-slash' : 'i-heroicons-eye',
      onSelect: () => emit('toggleActive'),
    },
    {
      label: 'Naikkan urutan',
      icon: 'i-heroicons-arrow-up',
      disabled: !props.canMoveUp,
      onSelect: () => emit('moveUp'),
    },
    {
      label: 'Turunkan urutan',
      icon: 'i-heroicons-arrow-down',
      disabled: !props.canMoveDown,
      onSelect: () => emit('moveDown'),
    },
  ],
  [
    {
      label: 'Hapus...',
      icon: 'i-heroicons-trash',
      color: 'error',
      onSelect: () => emit('delete'),
    },
  ],
])
</script>

<template>
  <div class="flex items-center justify-end gap-1.5">
    <UButton
      type="button"
      size="sm"
      variant="outline"
      color="neutral"
      class="min-h-10 border-[#E7E2D9] bg-white px-3 text-xs font-semibold text-[#1C1917] hover:bg-[#FAF8F5]"
      @click="emit('edit')"
    >
      Edit
    </UButton>
    <UDropdownMenu :items="menuItems" :content="{ align: 'end' }">
      <UButton
        type="button"
        size="sm"
        variant="ghost"
        color="neutral"
        icon="i-heroicons-ellipsis-vertical"
        class="min-h-10 min-w-10 text-[#57534E] hover:bg-[#FAF8F5] hover:text-[#1C1917]"
        :aria-label="`Menu aksi lainnya untuk ${itemLabel}`"
      />
    </UDropdownMenu>
  </div>
</template>

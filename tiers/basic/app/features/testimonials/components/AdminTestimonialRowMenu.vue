<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import type { AdminTestimonial } from '../../../../../../shared/types/admin'

const props = defineProps<{
  item: AdminTestimonial
  canMoveUp: boolean
  canMoveDown: boolean
}>()

const emit = defineEmits<{
  edit: []
  toggleFeatured: []
  moveUp: []
  moveDown: []
  delete: []
}>()

const menuItems = computed<DropdownMenuItem[][]>(() => {
  const primary: DropdownMenuItem[] = [
    { label: 'Edit testimoni', icon: 'i-heroicons-pencil-square', onSelect: () => emit('edit') },
  ]
  if (!props.item.isDemo) {
    primary.push({
      label: props.item.isFeatured ? 'Lepas dari unggulan' : 'Jadikan unggulan',
      icon: 'i-heroicons-star',
      onSelect: () => emit('toggleFeatured'),
    })
  }
  if (props.canMoveUp) primary.push({ label: 'Naikkan urutan', icon: 'i-heroicons-arrow-up', onSelect: () => emit('moveUp') })
  if (props.canMoveDown) primary.push({ label: 'Turunkan urutan', icon: 'i-heroicons-arrow-down', onSelect: () => emit('moveDown') })
  return [primary, [{ label: 'Hapus testimoni', icon: 'i-heroicons-trash', color: 'error', onSelect: () => emit('delete') }]]
})
</script>

<template>
  <UDropdownMenu :items="menuItems" :content="{ align: 'end' }">
    <UButton type="button" variant="ghost" color="neutral" icon="i-heroicons-ellipsis-vertical" aria-label="Menu lainnya untuk testimoni" class="min-h-10 min-w-10 justify-center rounded-lg text-[#57534E] hover:bg-[#F7F5F1] hover:text-[#1C1917]" />
  </UDropdownMenu>
</template>

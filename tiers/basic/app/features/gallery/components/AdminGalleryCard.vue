<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import type { AdminGalleryItem } from '../../../../../../shared/types/admin'

const props = defineProps<{
  item: AdminGalleryItem
  canReorder: boolean
  canMoveUp: boolean
  canMoveDown: boolean
}>()

const emit = defineEmits<{ edit: [], toggleActive: [], moveUp: [], moveDown: [], delete: [] }>()

const menuItems = computed<DropdownMenuItem[][]>(() => {
  const primary: DropdownMenuItem[] = [
    { label: 'Edit caption & tag', icon: 'i-heroicons-pencil-square', onSelect: () => emit('edit') },
    { label: props.item.isActive ? 'Sembunyikan' : 'Tampilkan', icon: props.item.isActive ? 'i-heroicons-eye-slash' : 'i-heroicons-eye', onSelect: () => emit('toggleActive') },
  ]
  if (props.canMoveUp) primary.push({ label: 'Naikkan urutan', icon: 'i-heroicons-arrow-up', onSelect: () => emit('moveUp') })
  if (props.canMoveDown) primary.push({ label: 'Turunkan urutan', icon: 'i-heroicons-arrow-down', onSelect: () => emit('moveDown') })
  return [primary, [{ label: 'Hapus foto', icon: 'i-heroicons-trash', color: 'error', onSelect: () => emit('delete') }]]
})
</script>

<template>
  <article class="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E7E2D9] bg-white transition-colors hover:border-[#D6CFC3]">
    <div class="relative aspect-4/5 w-full overflow-hidden bg-[#E7E2D9]">
      <img
        v-if="item.imageUrl"
        :src="item.imageUrl"
        :alt="item.caption || 'Foto hasil kerja salon'"
        width="400"
        height="500"
        loading="lazy"
        class="h-full w-full object-cover transition-opacity"
        :class="!item.isActive ? 'grayscale opacity-45' : ''"
      >
      <div v-else class="flex h-full items-center justify-center px-4 text-center text-xs text-[#57534E]">
        Pratinjau foto tidak tersedia
      </div>

      <button
        v-if="canReorder"
        type="button"
        aria-label="Seret untuk mengubah urutan foto"
        title="Seret untuk mengubah urutan"
        class="row-drag-handle absolute left-2 top-2 inline-flex h-10 w-10 cursor-grab items-center justify-center rounded-xl bg-white/95 text-[#1C1917] shadow-sm transition-opacity hover:bg-white hover:text-[#BE185D] active:cursor-grabbing sm:h-9 sm:w-9 max-md:opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100"
      >
        <UIcon name="i-lucide-grip-vertical" aria-hidden="true" class="h-4 w-4" />
      </button>

      <div class="absolute right-2 top-2 flex items-center gap-1.5 transition-opacity max-md:opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
        <button
          type="button"
          :aria-label="item.isActive ? 'Sembunyikan foto dari halaman salon' : 'Tampilkan foto di halaman salon'"
          :title="item.isActive ? 'Sembunyikan' : 'Tampilkan'"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#1C1917] shadow-sm hover:bg-white hover:text-[#BE185D] sm:h-9 sm:w-9"
          @click="emit('toggleActive')"
        >
          <UIcon :name="item.isActive ? 'i-heroicons-eye-slash' : 'i-heroicons-eye'" aria-hidden="true" class="h-4 w-4" />
        </button>

        <UDropdownMenu :items="menuItems" :content="{ align: 'end' }">
          <UButton type="button" variant="solid" color="neutral" icon="i-heroicons-ellipsis-vertical" aria-label="Aksi lainnya untuk foto" class="h-10 w-10 justify-center rounded-xl bg-white/95 p-0 text-[#1C1917] shadow-sm hover:bg-white hover:text-[#BE185D] sm:h-9 sm:w-9" />
        </UDropdownMenu>
      </div>

      <UBadge v-if="!item.isActive" class="absolute bottom-2.5 left-2.5 rounded-full bg-[#1C1917] px-2.5 py-1 text-[11px] font-semibold text-white">
        Disembunyikan
      </UBadge>
    </div>

    <div class="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
      <p class="line-clamp-2 text-[13px] font-medium leading-snug" :class="item.caption ? (item.isActive ? 'text-[#1C1917]' : 'text-[#57534E]') : 'italic text-[#57534E]'">
        {{ item.caption || 'Tanpa caption' }}
      </p>

      <div v-if="item.serviceName || item.staffName" class="flex flex-wrap gap-1.5">
        <span v-if="item.serviceName" class="rounded-full bg-[#F5F1EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#57534E]">
          {{ item.serviceName }}
        </span>
        <span v-if="item.staffName" class="rounded-full bg-[#F5F1EA] px-2.5 py-0.5 text-[11px] font-semibold text-[#57534E]">
          {{ item.staffName }}
        </span>
      </div>
    </div>
  </article>
</template>

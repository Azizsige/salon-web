<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'
import type { AdminStaff } from '../../../../../../shared/types/admin'
import { getCategoryBadgeClass } from '../../services/utils/categoryBadge'

const props = defineProps<{
  member: AdminStaff
  canReorder: boolean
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
    { label: 'Edit profil', icon: 'i-heroicons-pencil-square', onSelect: () => emit('edit') },
    { label: props.member.isActive ? 'Sembunyikan' : 'Tampilkan', icon: props.member.isActive ? 'i-heroicons-eye-slash' : 'i-heroicons-eye', onSelect: () => emit('toggleActive') },
    { label: 'Naikkan urutan', icon: 'i-heroicons-arrow-up', disabled: !props.canMoveUp, onSelect: () => emit('moveUp') },
    { label: 'Turunkan urutan', icon: 'i-heroicons-arrow-down', disabled: !props.canMoveDown, onSelect: () => emit('moveDown') },
  ],
  [{ label: 'Hapus...', icon: 'i-heroicons-trash', color: 'error', onSelect: () => emit('delete') }],
])
</script>

<template>
  <article
    class="relative flex h-full flex-col rounded-2xl border border-[#E7E2D9] p-5 transition-colors hover:border-[#D6CFC3]"
    :class="member.isActive ? 'bg-white' : 'bg-[#FAF8F5]'"
  >
    <div class="mb-3 flex items-center justify-between gap-2">
      <AdminDragHandle :enabled="canReorder" :label="member.name" />
      <UBadge v-if="member.galleryCount > 0" color="neutral" variant="soft" size="sm" class="tabular-nums">
        {{ member.galleryCount }} foto galeri
      </UBadge>
    </div>

    <div class="flex gap-4">
      <div class="relative shrink-0">
        <img v-if="member.photoUrl" :src="member.photoUrl" :alt="`Foto ${member.name}`" width="72" height="90" class="aspect-4/5 w-18 rounded-2xl border border-[#E7E2D9] object-cover">
        <div v-else aria-hidden="true" class="flex aspect-4/5 w-18 items-center justify-center rounded-2xl font-serif text-xl font-bold" :class="getCategoryBadgeClass(member.name)">
          {{ getNameInitials(member.name) }}
        </div>
        <span v-if="!member.photoUrl" aria-hidden="true" class="absolute -bottom-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border border-[#E7E2D9] bg-white text-[#57534E]">
          <UIcon name="i-heroicons-camera" class="h-3.5 w-3.5" />
        </span>
      </div>

      <div class="min-w-0 flex-1">
        <h2 class="truncate text-base font-bold" :class="member.isActive ? 'text-[#1C1917]' : 'text-[#57534E]'">{{ member.name }}</h2>
        <p class="truncate text-sm font-medium text-[#9D174D]">{{ member.roleTitle }}</p>
        <p v-if="member.bio" class="mt-2 line-clamp-3 text-xs leading-relaxed text-[#57534E]">{{ member.bio }}</p>
      </div>
    </div>

    <div class="mt-auto flex items-center justify-between gap-2 border-t border-[#F0EBE3] pt-4">
      <div class="flex items-center gap-2">
        <USwitch :model-value="member.isActive" :aria-label="`Tampil di halaman salon: ${member.name}`" @update:model-value="emit('toggleActive')" />
        <span class="text-xs font-medium text-[#57534E]">{{ member.isActive ? 'Tampil di situs' : 'Disembunyikan' }}</span>
      </div>

      <div class="flex items-center gap-1">
        <UButton type="button" size="sm" variant="outline" color="neutral" class="min-h-10 border-[#E7E2D9] bg-white px-3 text-xs font-semibold text-[#1C1917]" @click="emit('edit')">
          Edit
        </UButton>
        <UDropdownMenu :items="menuItems" :content="{ align: 'end' }">
          <UButton type="button" size="sm" variant="ghost" color="neutral" icon="i-heroicons-ellipsis-vertical" class="min-h-10 min-w-10 text-[#57534E]" :aria-label="`Menu aksi lainnya untuk ${member.name}`" />
        </UDropdownMenu>
      </div>
    </div>
  </article>
</template>

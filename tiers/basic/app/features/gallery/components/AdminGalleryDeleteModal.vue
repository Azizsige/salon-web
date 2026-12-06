<script setup lang="ts">
import type { AdminGalleryItem } from '../../../../../../shared/types/admin'

const open = defineModel<boolean>('open', { required: true })

defineProps<{
  item: AdminGalleryItem | null
  busy: boolean
}>()

const emit = defineEmits<{ confirm: [] }>()
</script>

<template>
  <UModal
    v-model:open="open"
    title="Hapus foto ini?"
    description="Foto akan dihapus permanen dari daftar galeri salon dan tidak bisa dikembalikan."
    :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[440px]' }"
  >
    <template #body>
      <div v-if="item" class="space-y-4">
        <div class="flex items-start gap-3.5 rounded-xl border border-[#E7E2D9] bg-[#FAF8F4] p-3">
          <img
            v-if="item.imageUrl"
            :src="item.imageUrl"
            :alt="item.caption || 'Pratinjau foto yang akan dihapus'"
            width="64"
            height="80"
            class="h-20 w-16 shrink-0 rounded-lg border border-[#E7E2D9] object-cover"
          >
          <div class="min-w-0 flex-1 space-y-1">
            <p class="line-clamp-2 text-sm font-semibold text-[#1C1917]">
              {{ item.caption || 'Tanpa caption' }}
            </p>
            <p class="text-xs text-[#57534E]">
              {{ [item.serviceName, item.staffName].filter(Boolean).join(' • ') || 'Tanpa tag layanan & stylist' }}
            </p>
          </div>
        </div>

        <p class="text-sm leading-relaxed text-[#57534E]">
          Foto dihapus permanen dari galeri dan tidak muncul lagi di halaman publik. Jika hanya ingin menyembunyikan sementara, gunakan tombol sembunyikan pada kartu foto.
        </p>

        <div class="flex gap-2 pt-1">
          <UButton
            type="button"
            variant="outline"
            color="neutral"
            class="min-h-11 flex-1 justify-center rounded-xl border-[#E7E2D9] text-sm font-semibold text-[#1C1917]"
            :disabled="busy"
            @click="open = false"
          >
            Batal
          </UButton>
          <UButton
            type="button"
            color="error"
            class="min-h-11 flex-1 justify-center rounded-xl bg-[#B91C1C] text-sm font-semibold text-white hover:bg-[#991B1B]"
            :loading="busy"
            :disabled="busy"
            @click="emit('confirm')"
          >
            Hapus foto
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>

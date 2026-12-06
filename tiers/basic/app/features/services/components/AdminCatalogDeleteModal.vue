<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })

const props = defineProps<{
  kind: 'service' | 'category'
  name: string
  isActive: boolean
  usageCount: number
  busy: boolean
}>()

const emit = defineEmits<{
  deactivate: []
  confirmDelete: []
}>()

const hasUsage = computed(() => props.usageCount > 0)

const descriptionText = computed(() => {
  if (props.kind === 'service') {
    return hasUsage.value
      ? `Layanan ini sudah dipakai di ${props.usageCount} booking, sehingga tidak dapat dihapus permanen untuk menjaga integritas data. Nonaktifkan saja agar tidak tampil di halaman salon.`
      : 'Layanan ini belum pernah dibooking. Setelah dihapus permanen, data tidak dapat dikembalikan.'
  }
  return hasUsage.value
    ? `Kategori ini masih memiliki ${props.usageCount} layanan. Pindahkan layanan terlebih dahulu atau nonaktifkan kategori ini agar tidak tampil di halaman salon.`
    : 'Kategori ini belum memiliki layanan. Setelah dihapus permanen, data tidak dapat dikembalikan.'
})
</script>

<template>
  <UModal
    v-model:open="open"
    :title="`Hapus “${name}”?`"
    :description="descriptionText"
    :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[440px]' }"
  >
    <template #body>
      <p class="text-sm leading-relaxed text-[#57534E]">
        {{ descriptionText }}
      </p>

      <div class="mt-5 flex flex-col gap-2">
        <UButton
          v-if="isActive"
          type="button"
          block
          class="min-h-11 justify-center rounded-xl bg-[#1C1917] text-sm font-semibold text-white hover:bg-[#292524]"
          :loading="busy"
          :disabled="busy"
          @click="emit('deactivate')"
        >
          Matikan saja, simpan riwayat
        </UButton>

        <div class="flex gap-2">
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
            variant="outline"
            color="error"
            class="min-h-11 flex-1 justify-center rounded-xl border-[#FECACA] text-sm font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
            :loading="busy"
            :disabled="busy || hasUsage"
            @click="emit('confirmDelete')"
          >
            Hapus permanen
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>

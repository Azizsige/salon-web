<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })

const props = defineProps<{
  name: string
  isActive: boolean
  galleryCount: number
  busy: boolean
}>()

const emit = defineEmits<{
  deactivate: []
  confirmDelete: []
}>()

const descriptionText = computed(() =>
  props.galleryCount > 0
    ? `${props.name} ditandai di ${props.galleryCount} foto galeri. Jika dihapus permanen, tag stylist pada foto tersebut akan dikosongkan. Disarankan disembunyikan saja.`
    : `${props.name} belum ditandai di foto galeri mana pun. Setelah dihapus permanen, profil tidak dapat dikembalikan.`,
)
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
          Sembunyikan saja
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
            :disabled="busy"
            @click="emit('confirmDelete')"
          >
            Hapus permanen
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>

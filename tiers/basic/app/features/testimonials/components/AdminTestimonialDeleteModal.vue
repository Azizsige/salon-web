<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })

const props = defineProps<{
  customerName: string
  busy: boolean
}>()

const emit = defineEmits<{ confirm: [] }>()

const cleanName = computed(() => props.customerName.replace(/\(.*\)/g, '').trim() || 'pelanggan ini')
</script>

<template>
  <UModal
    v-model:open="open"
    :title="`Hapus testimoni dari ${cleanName}?`"
    description="Testimoni dihapus permanen dan tidak bisa dikembalikan."
    :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[420px]' }"
  >
    <template #body>
      <p class="text-sm leading-relaxed text-[#57534E]">
        Testimoni dihapus permanen dan tidak bisa dikembalikan. Kalau cuma mau menyembunyikannya, matikan toggle Tampil.
      </p>

      <div class="mt-5 flex gap-2">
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
          Hapus testimoni
        </UButton>
      </div>
    </template>
  </UModal>
</template>

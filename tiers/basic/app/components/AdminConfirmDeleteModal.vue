<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })

defineProps<{
  title: string
  itemName: string
  description?: string
  loading?: boolean
}>()

const emit = defineEmits<{
  confirm: []
}>()
</script>

<template>
  <UModal
    v-model:open="open"
    :title="title"
    :description="description || `Data '${itemName}' akan dihapus secara permanen dari database.`"
    :ui="{ content: 'bg-white text-[#1C1917]' }"
  >
    <template #body>
      <p class="text-sm text-[#57534E]">
        Yakin ingin menghapus <span class="font-semibold text-[#1C1917]">{{ itemName }}</span>?
        {{ description || 'Tindakan ini tidak dapat dibatalkan.' }}
      </p>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton
          type="button"
          variant="outline"
          color="neutral"
          class="min-h-11"
          :disabled="loading"
          @click="open = false"
        >
          Batal
        </UButton>
        <UButton
          type="button"
          color="error"
          class="min-h-11"
          :loading="loading"
          :disabled="loading"
          @click="emit('confirm')"
        >
          Hapus Data
        </UButton>
      </div>
    </template>
  </UModal>
</template>

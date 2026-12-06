<script setup lang="ts">
import type { AllowedStorageFolder } from '../../../../shared/schemas/storage'
import { useImageUpload } from '../features/storage/composables/useImageUpload'

const props = defineProps<{
  folder: AllowedStorageFolder
  modelValue: string | null
  initialPreviewUrl?: string | null
  label: string
  hint?: string
  required?: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string | null]
  'update:uploading': [value: boolean]
}>()

const { status, errorMessage, uploadFile } = useImageUpload(props.folder)
const previewUrl = ref<string | null>(props.initialPreviewUrl ?? null)
const inputId = useId()

watch(() => props.initialPreviewUrl, (next) => {
  if (next !== undefined) previewUrl.value = next
})

const isBusy = computed(() => status.value === 'compressing' || status.value === 'uploading')
const busyLabel = computed(() =>
  status.value === 'compressing' ? 'Mengompresi gambar...' : 'Mengunggah foto ke storage...',
)

watch(isBusy, val => emit('update:uploading', val), { immediate: true })
onBeforeUnmount(() => emit('update:uploading', false))

async function onFileSelected(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  const uploaded = await uploadFile(file)
  if (uploaded) {
    emit('update:modelValue', uploaded.objectKey)
    previewUrl.value = uploaded.publicUrl
  }
  input.value = ''
}

function removeImage() {
  if (isBusy.value) return
  emit('update:modelValue', null)
  previewUrl.value = null
}
</script>

<template>
  <div class="space-y-3">
    <div class="flex items-center justify-between gap-2">
      <label :for="inputId" class="block text-sm font-medium text-[#1C1917]">
        {{ label }} <span v-if="required" class="text-[#BE185D]">*</span>
      </label>
      <button v-if="modelValue && !required" type="button" :disabled="isBusy" class="inline-flex min-h-9 items-center rounded px-2 text-xs font-medium text-[#991B1B] hover:bg-[#FEF2F2] disabled:opacity-50" @click="removeImage">
        Hapus foto
      </button>
    </div>

    <div v-if="previewUrl" class="flex items-start gap-4 rounded-xl border border-[#E7E2D9] bg-[#FAF8F5] p-3">
      <img :src="previewUrl" alt="Pratinjau foto terunggah" width="96" height="120" class="aspect-4/5 w-20 shrink-0 rounded-lg border border-[#E7E2D9] object-cover">
      <div class="min-w-0 space-y-1">
        <p class="text-xs font-semibold text-[#065F46]">Foto siap disimpan</p>
        <p class="break-all font-mono text-[11px] text-[#57534E]">{{ modelValue }}</p>
      </div>
    </div>

    <input
      :id="inputId"
      type="file"
      accept="image/jpeg,image/png,image/webp"
      :disabled="isBusy"
      class="block min-h-11 w-full rounded-xl border border-[#D6D3D1] bg-white px-3 py-2 text-sm text-[#1C1917] file:mr-3 file:rounded-lg file:border-0 file:bg-[#FAF8F5] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-[#1C1917] disabled:opacity-60"
      @change="onFileSelected"
    >

    <div v-if="isBusy" class="flex items-center gap-2 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] px-3 py-2 text-xs font-semibold text-[#9D174D]" role="status">
      <UIcon name="i-lucide-loader-circle" aria-hidden="true" class="h-4 w-4 shrink-0 animate-spin" />
      <span>{{ busyLabel }} Mohon tunggu sampai selesai.</span>
    </div>
    <p v-else-if="hint" class="text-xs text-[#57534E]">{{ hint }}</p>
    <UAlert v-if="status === 'error' && errorMessage" color="error" variant="soft" icon="i-heroicons-exclamation-circle" title="Gagal mengunggah" :description="errorMessage" role="alert" />
  </div>
</template>

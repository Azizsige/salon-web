<script setup lang="ts">
import { useImageUpload } from '../composables/useImageUpload'

const { status, errorMessage, result, uploadFile } = useImageUpload('test')
const selectedFile = ref<File | null>(null)

const isBusy = computed(() => status.value === 'compressing' || status.value === 'uploading')

const statusText = computed(() => {
  if (status.value === 'compressing') return 'Mengompresi gambar di browser...'
  if (status.value === 'uploading') return 'Mengunggah gambar ke storage...'
  return ''
})

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  selectedFile.value = input.files?.[0] ?? null
}

async function onUploadClick() {
  if (!selectedFile.value) return
  await uploadFile(selectedFile.value)
}
</script>

<template>
  <div class="space-y-5">
    <div class="space-y-2">
      <label for="storage-test-file" class="block text-sm font-medium text-[#1C1917]">
        Pilih gambar uji (JPG, PNG, atau WebP, maksimal 5 MB)
      </label>
      <input
        id="storage-test-file"
        type="file"
        accept="image/jpeg,image/png,image/webp"
        class="block min-h-11 w-full rounded-lg border border-[#D6D3D1] bg-white px-3 py-2 text-sm text-[#1C1917] file:mr-3 file:rounded-md file:border-0 file:bg-[#FAF8F5] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-[#1C1917]"
        @change="onFileChange"
      >
    </div>

    <div class="flex flex-wrap items-center gap-3">
      <UButton
        type="button"
        color="primary"
        size="lg"
        :loading="isBusy"
        :disabled="!selectedFile || isBusy"
        class="min-h-11 bg-[#BE185D] text-white hover:bg-[#9D174D] active:bg-[#831843]"
        @click="onUploadClick"
      >
        {{ isBusy ? statusText : 'Unggah Gambar Uji' }}
      </UButton>
      <span v-if="!selectedFile && status === 'idle'" class="text-sm text-[#57534E]">
        Belum ada file dipilih.
      </span>
    </div>

    <UAlert
      v-if="status === 'error' && errorMessage"
      color="error"
      variant="soft"
      icon="i-heroicons-exclamation-circle"
      title="Unggah gagal"
      :description="errorMessage"
      role="alert"
    />

    <div
      v-if="status === 'success' && result"
      class="space-y-3 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-[#047857]"
      role="status"
    >
      <p class="text-sm font-semibold">
        Gambar berhasil diunggah.
      </p>
      <p class="break-all font-mono text-xs text-[#1C1917]">
        object_key: {{ result.objectKey }}
      </p>
      <img
        v-if="result.publicUrl"
        :src="result.publicUrl"
        alt="Pratinjau gambar hasil unggah"
        width="320"
        height="200"
        class="h-44 w-full max-w-xs rounded-md border border-[#E7E5E4] object-cover"
      >
    </div>
  </div>
</template>

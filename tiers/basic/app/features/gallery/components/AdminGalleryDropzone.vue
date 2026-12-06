<script setup lang="ts">
import { useImageUpload } from '../../storage/composables/useImageUpload'

const props = defineProps<{
  modelValue: string
  initialPreviewUrl?: string | null
}>()

const emit = defineEmits<{
  'update:modelValue': [value: string]
  'update:uploading': [value: boolean]
}>()

const { status, errorMessage, uploadFile } = useImageUpload('gallery')
const fileInputRef = ref<HTMLInputElement | null>(null)
const previewUrl = ref<string | null>(props.initialPreviewUrl ?? null)
const dragging = ref(false)

watch([() => props.initialPreviewUrl, () => props.modelValue], ([nextPreview, nextKey]) => {
  if (!nextKey) previewUrl.value = null
  else if (nextPreview) previewUrl.value = nextPreview
})

const isBusy = computed(() => status.value === 'compressing' || status.value === 'uploading')
const busyLabel = computed(() =>
  status.value === 'compressing' ? 'Mengompresi gambar...' : 'Mengunggah foto ke storage...',
)

watch(isBusy, val => emit('update:uploading', val), { immediate: true })
onBeforeUnmount(() => emit('update:uploading', false))

async function handleFile(file?: File | null) {
  if (!file || isBusy.value) return
  const uploaded = await uploadFile(file)
  if (uploaded) {
    emit('update:modelValue', uploaded.objectKey)
    previewUrl.value = uploaded.publicUrl
  }
}

function onInputChange(event: Event) {
  const input = event.target as HTMLInputElement
  handleFile(input.files?.[0])
  input.value = ''
}

function onDrop(event: DragEvent) {
  dragging.value = false
  handleFile(event.dataTransfer?.files?.[0])
}
</script>

<template>
  <div class="space-y-2.5">
    <input ref="fileInputRef" type="file" accept="image/jpeg,image/png,image/webp" class="sr-only" :disabled="isBusy" @change="onInputChange">

    <div v-if="previewUrl" class="flex items-start gap-4 rounded-2xl border border-[#E7E2D9] bg-[#FAF8F4] p-3.5">
      <img :src="previewUrl" alt="Pratinjau foto galeri" width="112" height="140" class="aspect-4/5 w-24 shrink-0 rounded-xl border border-[#E7E2D9] object-cover">
      <div class="flex min-w-0 flex-1 flex-col justify-between gap-2.5">
        <div class="space-y-1">
          <p class="text-xs font-semibold text-[#065F46]">Foto siap disimpan</p>
          <p class="text-xs leading-relaxed text-[#57534E]">Foto akan dipotong otomatis ke rasio potret 4:5 di galeri halaman salon.</p>
        </div>
        <div>
          <UButton type="button" size="sm" variant="outline" color="neutral" icon="i-heroicons-arrow-up-tray" class="min-h-10 justify-center rounded-xl border-[#E7E2D9] bg-white text-[#1C1917]" :loading="isBusy" :disabled="isBusy" @click="fileInputRef?.click()">
            Ganti foto
          </UButton>
        </div>
      </div>
    </div>

    <button
      v-else
      type="button"
      :disabled="isBusy"
      class="flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors disabled:opacity-70"
      :class="dragging ? 'border-[#BE185D] bg-[#FDF2F8]' : 'border-[#D6CFC3] bg-[#FAF8F4] hover:border-[#BE185D]'"
      @click="fileInputRef?.click()"
      @dragover.prevent="dragging = true"
      @dragleave.prevent="dragging = false"
      @drop.prevent="onDrop"
    >
      <span class="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E7E2D9] bg-white text-[#57534E]">
        <UIcon :name="isBusy ? 'i-lucide-loader-circle' : 'i-heroicons-arrow-up-tray'" aria-hidden="true" class="h-5 w-5" :class="isBusy ? 'animate-spin text-[#BE185D]' : ''" />
      </span>
      <span class="mt-1 text-sm font-semibold text-[#1C1917]">
        {{ isBusy ? busyLabel : 'Seret foto ke sini, atau klik untuk pilih' }}
      </span>
      <span class="text-xs text-[#57534E]">JPG, PNG, atau WebP • Maks. 5 MB • Rasio potret 4:5</span>
    </button>

    <div v-if="isBusy" class="flex items-center gap-2 rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] px-3 py-2 text-xs font-semibold text-[#9D174D]" role="status">
      <UIcon name="i-lucide-loader-circle" aria-hidden="true" class="h-4 w-4 shrink-0 animate-spin" />
      <span>{{ busyLabel }} Mohon tunggu sampai selesai.</span>
    </div>
    <UAlert v-if="status === 'error' && errorMessage" color="error" variant="soft" icon="i-heroicons-exclamation-circle" title="Gagal mengunggah" :description="errorMessage" role="alert" />
  </div>
</template>

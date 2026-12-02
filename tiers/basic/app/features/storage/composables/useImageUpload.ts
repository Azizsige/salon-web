import imageCompression from 'browser-image-compression'
import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_BYTES,
  type AllowedImageMimeType,
  type AllowedStorageFolder,
} from '../../../../../../shared/schemas/storage'
import { sendFileToStorage, type PresignResponse } from './uploadTransport'

export type UploadStatus = 'idle' | 'compressing' | 'uploading' | 'success' | 'error'

export interface UploadedImageResult {
  objectKey: string
  publicUrl: string | null
  sizeBytes: number
}

function isAllowedMime(value: string): value is AllowedImageMimeType {
  return (ALLOWED_IMAGE_MIME_TYPES as readonly string[]).includes(value)
}

export function useImageUpload(folder: AllowedStorageFolder = 'gallery') {
  const status = ref<UploadStatus>('idle')
  const errorMessage = ref('')
  const result = ref<UploadedImageResult | null>(null)

  async function uploadFile(file: File): Promise<UploadedImageResult | null> {
    errorMessage.value = ''
    result.value = null

    if (!isAllowedMime(file.type)) {
      status.value = 'error'
      errorMessage.value = 'Format gambar harus JPG, PNG, atau WebP.'
      return null
    }
    if (file.size > MAX_IMAGE_BYTES) {
      status.value = 'error'
      errorMessage.value = 'Ukuran file melebihi batas 5 MB.'
      return null
    }

    try {
      status.value = 'compressing'
      const compressed = await imageCompression(file, {
        maxSizeMB: 1.5,
        maxWidthOrHeight: 1600,
        useWebWorker: true,
      })
      const contentType = isAllowedMime(compressed.type) ? compressed.type : file.type

      status.value = 'uploading'
      const target = await $fetch<PresignResponse>('/api/admin/storage/presign', {
        method: 'POST',
        body: { contentType, fileSize: compressed.size, folder },
      })
      const uploaded = await sendFileToStorage(target, compressed, contentType)
      result.value = { ...uploaded, sizeBytes: compressed.size }
      status.value = 'success'
      return result.value
    } catch (err: unknown) {
      status.value = 'error'
      const fetchErr = err as { data?: { statusMessage?: string }, message?: string }
      errorMessage.value = fetchErr?.data?.statusMessage || fetchErr?.message || 'Gagal mengunggah gambar.'
      return null
    }
  }

  return { status, errorMessage, result, uploadFile }
}

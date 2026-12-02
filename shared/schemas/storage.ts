import { z } from 'zod'

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
] as const

export const ALLOWED_STORAGE_FOLDERS = [
  'gallery',
  'staff',
  'test',
] as const

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024

export const presignUploadSchema = z.object({
  contentType: z.enum(ALLOWED_IMAGE_MIME_TYPES, {
    error: 'Format gambar harus JPG, PNG, atau WebP.',
  }),
  fileSize: z
    .number({ error: 'Ukuran file wajib berupa angka.' })
    .int()
    .positive('Ukuran file tidak valid.')
    .max(MAX_IMAGE_BYTES, 'Ukuran gambar maksimal 5 MB.'),
  folder: z.enum(ALLOWED_STORAGE_FOLDERS).default('gallery'),
})

export type AllowedImageMimeType = (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
export type AllowedStorageFolder = (typeof ALLOWED_STORAGE_FOLDERS)[number]
export type PresignUploadInput = z.infer<typeof presignUploadSchema>

import { randomUUID } from 'node:crypto'
import type { AllowedImageMimeType } from '../../../../shared/schemas/storage'

export interface R2StorageConfig {
  accountId: string
  accessKeyId: string
  secretAccessKey: string
  bucket: string
  publicUrl: string
}

export interface PresignedUploadResult {
  uploadUrl: string
  objectKey: string
  publicUrl: string | null
  expiresIn: number
}

export class StorageServiceError extends Error {
  statusCode: number
  statusMessage: string

  constructor(statusCode: number, statusMessage: string) {
    super(statusMessage)
    this.statusCode = statusCode
    this.statusMessage = statusMessage
  }
}

const MIME_TO_EXT: Record<AllowedImageMimeType, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
}

export function assertR2Config(config: Partial<R2StorageConfig>): R2StorageConfig {
  const { accountId, accessKeyId, secretAccessKey, bucket, publicUrl = '' } = config
  if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
    throw new StorageServiceError(
      503,
      'Konfigurasi Cloudflare R2 belum lengkap di environment server.',
    )
  }
  return { accountId, accessKeyId, secretAccessKey, bucket, publicUrl }
}

export function buildObjectKey(
  folder: string,
  contentType: AllowedImageMimeType,
  now = new Date(),
): string {
  const year = now.getUTCFullYear()
  const month = String(now.getUTCMonth() + 1).padStart(2, '0')
  return `${folder}/${year}/${month}/${randomUUID()}.${MIME_TO_EXT[contentType]}`
}

export function buildPublicAssetUrl(publicUrl: string, objectKey: string): string | null {
  const base = publicUrl.trim().replace(/\/+$/, '')
  return base ? `${base}/${objectKey}` : null
}

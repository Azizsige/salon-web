import { createHmac, randomUUID } from 'node:crypto'
import type { PresignUploadInput } from '../../../../shared/schemas/storage'
import {
  buildObjectKey,
  buildPublicAssetUrl,
  StorageServiceError,
} from './storageHelpers'

export interface ImageKitConfig {
  publicKey: string
  privateKey: string
  urlEndpoint: string
}

export interface ImageKitUploadTarget {
  provider: 'imagekit'
  uploadUrl: string
  objectKey: string
  publicUrl: string | null
  expiresIn: number
  fields: Record<string, string>
}

const IMAGEKIT_UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload'
const UPLOAD_EXPIRES_SECONDS = 300

export function assertImageKitConfig(config: Partial<ImageKitConfig>): ImageKitConfig {
  const { publicKey, privateKey, urlEndpoint } = config
  if (!publicKey || !privateKey || !urlEndpoint) {
    throw new StorageServiceError(
      503,
      'Konfigurasi ImageKit belum lengkap di environment server.',
    )
  }
  return { publicKey, privateKey, urlEndpoint }
}

export function createImageKitUploadTarget(
  rawConfig: Partial<ImageKitConfig>,
  input: PresignUploadInput,
  now = new Date(),
): ImageKitUploadTarget {
  const config = assertImageKitConfig(rawConfig)
  const objectKey = buildObjectKey(input.folder, input.contentType, now)
  const slashIdx = objectKey.lastIndexOf('/')
  const folder = `/${objectKey.slice(0, slashIdx)}`
  const fileName = objectKey.slice(slashIdx + 1)

  const token = randomUUID()
  const expire = Math.floor(now.getTime() / 1000) + UPLOAD_EXPIRES_SECONDS
  const signature = createHmac('sha1', config.privateKey)
    .update(`${token}${expire}`)
    .digest('hex')

  return {
    provider: 'imagekit',
    uploadUrl: IMAGEKIT_UPLOAD_URL,
    objectKey,
    publicUrl: buildPublicAssetUrl(config.urlEndpoint, objectKey),
    expiresIn: UPLOAD_EXPIRES_SECONDS,
    fields: {
      publicKey: config.publicKey,
      signature,
      expire: String(expire),
      token,
      fileName,
      folder,
      useUniqueFileName: 'false',
    },
  }
}

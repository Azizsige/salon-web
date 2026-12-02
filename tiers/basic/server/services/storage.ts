import { AwsClient } from 'aws4fetch'
import type { PresignUploadInput } from '../../../../shared/schemas/storage'
import {
  createImageKitUploadTarget,
  type ImageKitConfig,
  type ImageKitUploadTarget,
} from './imagekitStorage'
import {
  assertR2Config,
  buildObjectKey,
  buildPublicAssetUrl,
  StorageServiceError,
  type PresignedUploadResult,
  type R2StorageConfig,
} from './storageHelpers'

export {
  assertR2Config,
  buildObjectKey,
  buildPublicAssetUrl,
  createImageKitUploadTarget,
  StorageServiceError,
  type ImageKitConfig,
  type ImageKitUploadTarget,
  type PresignedUploadResult,
  type R2StorageConfig,
}

export type UploadTarget =
  | (PresignedUploadResult & { provider: 'r2' })
  | ImageKitUploadTarget

export interface StorageRuntimeConfig {
  storageProvider?: string
  imagekit?: Partial<ImageKitConfig>
  r2?: Partial<R2StorageConfig>
}

const PRESIGN_EXPIRES_SECONDS = 300

function createR2Client(config: R2StorageConfig) {
  return new AwsClient({
    accessKeyId: config.accessKeyId,
    secretAccessKey: config.secretAccessKey,
    service: 's3',
    region: 'auto',
  })
}

function buildR2Endpoint(config: R2StorageConfig, objectKey: string) {
  return `https://${config.accountId}.r2.cloudflarestorage.com/${config.bucket}/${objectKey}`
}

export async function createPresignedUploadUrl(
  rawConfig: Partial<R2StorageConfig>,
  input: PresignUploadInput,
): Promise<PresignedUploadResult> {
  const config = assertR2Config(rawConfig)
  const objectKey = buildObjectKey(input.folder, input.contentType)
  const client = createR2Client(config)
  const endpoint = `${buildR2Endpoint(config, objectKey)}?X-Amz-Expires=${PRESIGN_EXPIRES_SECONDS}`

  const signed = await client.sign(
    new Request(endpoint, { method: 'PUT', headers: { 'Content-Type': input.contentType } }),
    { aws: { signQuery: true } },
  )

  return {
    uploadUrl: signed.url,
    objectKey,
    publicUrl: buildPublicAssetUrl(config.publicUrl, objectKey),
    expiresIn: PRESIGN_EXPIRES_SECONDS,
  }
}

export async function createUploadTarget(
  runtime: StorageRuntimeConfig,
  input: PresignUploadInput,
): Promise<UploadTarget> {
  if (runtime.storageProvider === 'r2') {
    const res = await createPresignedUploadUrl(runtime.r2 ?? {}, input)
    return { provider: 'r2', ...res }
  }
  return createImageKitUploadTarget(runtime.imagekit ?? {}, input)
}

export async function deleteStorageObject(
  rawConfig: Partial<R2StorageConfig>,
  objectKey: string,
): Promise<void> {
  const config = assertR2Config(rawConfig)
  const response = await createR2Client(config).fetch(
    buildR2Endpoint(config, objectKey),
    { method: 'DELETE' },
  )
  if (!response.ok && response.status !== 404) {
    throw new StorageServiceError(502, `Gagal menghapus objek storage (HTTP ${response.status}).`)
  }
}

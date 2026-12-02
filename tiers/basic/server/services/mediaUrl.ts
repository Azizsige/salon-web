import { buildPublicAssetUrl } from './storageHelpers'

export interface MediaUrlConfig {
  storageProvider?: string
  imagekit?: { urlEndpoint?: string }
  r2?: { publicUrl?: string }
}

export function resolvePublicMediaUrl(
  objectKey: string | null | undefined,
  config: MediaUrlConfig,
): string | null {
  const key = objectKey?.trim()
  if (!key) {
    return null
  }
  if (key.startsWith('/') || key.startsWith('https://') || key.startsWith('http://')) {
    return key
  }

  const baseUrl = config.storageProvider === 'r2'
    ? config.r2?.publicUrl ?? ''
    : config.imagekit?.urlEndpoint ?? ''

  return buildPublicAssetUrl(baseUrl, key)
}

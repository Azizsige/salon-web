import { createHmac } from 'node:crypto'
import { describe, expect, it } from 'vitest'
import { presignUploadSchema } from '../../shared/schemas/storage'
import {
  buildObjectKey,
  buildPublicAssetUrl,
  createImageKitUploadTarget,
  createPresignedUploadUrl,
  createUploadTarget,
  type ImageKitConfig,
  type R2StorageConfig,
} from '../../tiers/basic/server/services/storage'

const sampleR2: R2StorageConfig = {
  accountId: 'acc123456',
  accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
  secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
  bucket: 'salon-media',
  publicUrl: 'https://media.namasalon.com/',
}

const sampleImageKit: ImageKitConfig = {
  publicKey: 'public_test_key_123',
  privateKey: 'private_test_key_456',
  urlEndpoint: 'https://ik.imagekit.io/salonweb/',
}

describe('storage service (ImageKit & R2)', () => {
  it('validates allowed image types and rejects non-image or oversized files', () => {
    expect(presignUploadSchema.safeParse({ contentType: 'image/webp', fileSize: 250_000, folder: 'gallery' }).success).toBe(true)
    expect(presignUploadSchema.safeParse({ contentType: 'application/pdf', fileSize: 100_000, folder: 'gallery' }).success).toBe(false)
    expect(presignUploadSchema.safeParse({ contentType: 'image/jpeg', fileSize: 6 * 1024 * 1024, folder: 'gallery' }).success).toBe(false)
  })

  it('builds structured object keys and clean public URLs', () => {
    const key = buildObjectKey('test', 'image/png', new Date('2026-12-02T00:00:00Z'))
    expect(key).toMatch(/^test\/2026\/12\/[0-9a-f-]{36}\.png$/)
    expect(buildPublicAssetUrl('https://ik.imagekit.io/salonweb/', key)).toBe(`https://ik.imagekit.io/salonweb/${key}`)
  })

  it('generates valid HMAC-SHA1 signed upload params for ImageKit', async () => {
    const fixedNow = new Date('2026-12-02T00:00:00Z')
    const target = createImageKitUploadTarget(sampleImageKit, { contentType: 'image/webp', fileSize: 80_000, folder: 'gallery' }, fixedNow)
    const expectedSig = createHmac('sha1', sampleImageKit.privateKey)
      .update(`${target.fields.token}${target.fields.expire}`)
      .digest('hex')

    expect(target.provider).toBe('imagekit')
    expect(target.uploadUrl).toBe('https://upload.imagekit.io/api/v1/files/upload')
    expect(target.fields.publicKey).toBe(sampleImageKit.publicKey)
    expect(target.fields.folder).toBe('/gallery/2026/12')
    expect(target.fields.signature).toBe(expectedSig)
    expect(target.publicUrl).toBe(`https://ik.imagekit.io/salonweb/${target.objectKey}`)

    const viaDispatcher = await createUploadTarget(
      { storageProvider: 'imagekit', imagekit: sampleImageKit },
      { contentType: 'image/jpeg', fileSize: 50_000, folder: 'test' },
    )
    expect(viaDispatcher.provider).toBe('imagekit')
  })

  it('generates a SigV4 presigned PUT URL for R2 and throws 503 when incomplete', async () => {
    const result = await createPresignedUploadUrl(sampleR2, { contentType: 'image/jpeg', fileSize: 120_000, folder: 'test' })
    const parsed = new URL(result.uploadUrl)
    expect(parsed.origin).toBe('https://acc123456.r2.cloudflarestorage.com')
    expect(parsed.searchParams.get('X-Amz-Algorithm')).toBe('AWS4-HMAC-SHA256')

    await expect(
      createUploadTarget({ storageProvider: 'imagekit', imagekit: {} }, { contentType: 'image/jpeg', fileSize: 10_000, folder: 'test' }),
    ).rejects.toMatchObject({ statusCode: 503 })
  })
})

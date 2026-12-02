import type { AllowedImageMimeType } from '../../../../../../shared/schemas/storage'

export interface PresignResponse {
  provider: 'imagekit' | 'r2'
  uploadUrl: string
  objectKey: string
  publicUrl: string | null
  expiresIn: number
  fields?: Record<string, string>
}

export async function sendFileToStorage(
  target: PresignResponse,
  file: Blob,
  contentType: AllowedImageMimeType,
): Promise<{ objectKey: string, publicUrl: string | null }> {
  if (target.provider === 'imagekit') {
    const formData = new FormData()
    formData.append('file', file)
    for (const [key, value] of Object.entries(target.fields ?? {})) {
      formData.append(key, value)
    }
    const res = await fetch(target.uploadUrl, { method: 'POST', body: formData })
    const body = await res.json().catch(() => null) as {
      filePath?: string
      url?: string
      message?: string
    } | null
    if (!res.ok) {
      throw new Error(body?.message || `Unggah ke ImageKit gagal (HTTP ${res.status}).`)
    }
    return {
      objectKey: body?.filePath ? body.filePath.replace(/^\/+/, '') : target.objectKey,
      publicUrl: body?.url ?? target.publicUrl,
    }
  }

  const putRes = await fetch(target.uploadUrl, {
    method: 'PUT',
    headers: { 'Content-Type': contentType },
    body: file,
  })
  if (!putRes.ok) {
    throw new Error(`Unggah ke storage gagal (HTTP ${putRes.status}).`)
  }
  return { objectKey: target.objectKey, publicUrl: target.publicUrl }
}

import type { H3Event } from 'h3'
import { z, type ZodType } from 'zod'
import { throwApiError } from './apiResponse'

const uuidSchema = z.string().uuid('ID tidak valid.')

export async function parseValidatedBody<T>(
  event: H3Event,
  schema: ZodType<T>,
  message = 'Input tidak valid. Periksa kembali kolom yang diisi.',
): Promise<T> {
  const body = await readBody(event)
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    throwApiError(422, message, parsed.error.flatten().fieldErrors)
  }
  return parsed.data
}

export function requireUuidParam(event: H3Event, paramName = 'id'): string {
  const raw = getRouterParam(event, paramName)
  const parsed = uuidSchema.safeParse(raw)
  if (!parsed.success) {
    throwApiError(400, 'Parameter ID tidak valid.')
  }
  return parsed.data
}

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 110)
}

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '')
  return digits.startsWith('0') ? `62${digits.slice(1)}` : digits
}

export function getPgErrorCode(err: unknown): string | undefined {
  const e = err as { code?: string, cause?: { code?: string } }
  return e?.code ?? e?.cause?.code
}

export function throwFriendlyDbError(err: unknown, resourceLabel: string): never {
  const code = getPgErrorCode(err)
  if (code === '23505') {
    throwApiError(409, `${resourceLabel} dengan data tersebut sudah terdaftar.`)
  }
  if (code === '23503') {
    throwApiError(409, `${resourceLabel} masih digunakan oleh data lain. Matikan statusnya sebagai ganti menghapus.`)
  }
  throw err
}

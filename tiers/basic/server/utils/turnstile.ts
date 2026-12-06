import type { H3Event } from 'h3'
import { throwApiError } from './apiResponse'

interface TurnstileVerifyResponse {
  success: boolean
}

export function isHoneypotTriggered(honeypotValue: string | undefined | null): boolean {
  return typeof honeypotValue === 'string' && honeypotValue.trim().length > 0
}

export async function verifyTurnstileIfConfigured(event: H3Event, token: string | undefined) {
  const { turnstileSecretKey } = useRuntimeConfig()
  if (!turnstileSecretKey) return

  if (!token || token.trim().length === 0) {
    throwApiError(400, 'Verifikasi keamanan diperlukan sebelum mengirim booking.')
  }

  const remoteIp = getRequestIP(event, { xForwardedFor: true }) || undefined
  const body = new URLSearchParams({
    secret: turnstileSecretKey,
    response: token.trim(),
    ...(remoteIp ? { remoteip: remoteIp } : {}),
  })

  const result = await $fetch<TurnstileVerifyResponse>(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    { method: 'POST', body },
  ).catch(() => ({ success: false }))

  if (!result?.success) {
    throwApiError(400, 'Verifikasi keamanan tidak valid. Muat ulang halaman lalu coba kembali.')
  }
}

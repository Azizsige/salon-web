import type { H3Event } from 'h3'
import { throwApiError } from './apiResponse'

interface RateBucket {
  timestamps: number[]
}

const buckets = new Map<string, RateBucket>()
const MAX_TRACKED_KEYS = 2000

export interface RateLimitDecision {
  allowed: boolean
  remaining: number
  retryAfterSeconds: number
}

export function checkRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  now = Date.now(),
): RateLimitDecision {
  const cutoff = now - windowMs
  const existing = buckets.get(key)
  const fresh = existing ? existing.timestamps.filter(ts => ts > cutoff) : []

  if (fresh.length >= maxRequests) {
    const oldest = fresh[0] ?? now
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000))
    buckets.set(key, { timestamps: fresh })
    return { allowed: false, remaining: 0, retryAfterSeconds }
  }

  fresh.push(now)
  if (buckets.size >= MAX_TRACKED_KEYS && !buckets.has(key)) {
    const firstKey = buckets.keys().next().value
    if (firstKey) buckets.delete(firstKey)
  }
  buckets.set(key, { timestamps: fresh })
  return { allowed: true, remaining: Math.max(0, maxRequests - fresh.length), retryAfterSeconds: 0 }
}

export function resetRateLimits() {
  buckets.clear()
}

export function assertRateLimit(
  event: H3Event,
  scope: string,
  maxRequests = 5,
  windowMs = 10 * 60 * 1000,
) {
  const ip = getRequestIP(event, { xForwardedFor: true }) || 'unknown'
  const decision = checkRateLimit(`${scope}:${ip}`, maxRequests, windowMs)
  if (!decision.allowed) {
    setResponseHeader(event, 'Retry-After', decision.retryAfterSeconds)
    throwApiError(
      429,
      'Terlalu banyak permintaan dalam waktu singkat. Coba lagi beberapa menit lagi atau hubungi salon lewat WhatsApp.',
    )
  }
}

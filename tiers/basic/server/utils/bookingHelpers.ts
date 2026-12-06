import { randomBytes } from 'node:crypto'

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'

export function generateBookingCode(dateIso: string): string {
  const compact = dateIso.replace(/-/g, '').slice(2, 8)
  const bytes = randomBytes(4)
  let suffix = ''
  for (const byte of bytes) {
    suffix += CODE_ALPHABET[byte % CODE_ALPHABET.length]
  }
  return `SLN-${compact}-${suffix}`
}

export function getTodayIsoInTimezone(timezone: string, now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: timezone || 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now)
  const year = parts.find(p => p.type === 'year')?.value ?? '2026'
  const month = parts.find(p => p.type === 'month')?.value ?? '01'
  const day = parts.find(p => p.type === 'day')?.value ?? '01'
  return `${year}-${month}-${day}`
}

export function isBookingDateAllowed(dateIso: string, timezone: string, now = new Date()): boolean {
  return dateIso >= getTodayIsoInTimezone(timezone, now)
}

const idrFormatter = new Intl.NumberFormat('id-ID')

export function formatIdr(amount: number): string {
  return `Rp ${idrFormatter.format(Math.max(0, Math.round(amount)))}`
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes} mnt`
  }
  const hours = Math.floor(minutes / 60)
  const remainder = minutes % 60
  return remainder === 0 ? `${hours} jam` : `${hours} jam ${remainder} mnt`
}

export function buildWhatsAppUrl(phone: string, message?: string): string {
  const digits = phone.replace(/\D/g, '')
  if (!digits) {
    return ''
  }
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${digits}${query}`
}

export function getNameInitials(name: string): string {
  const cleaned = name.replace(/\([^)]*\)/g, ' ').replace(/\[[^\]]*\]/g, ' ').trim()
  const source = cleaned || name.replace(/[[\]()]/g, '').trim()
  const parts = source.split(/\s+/).filter(Boolean)
  if (parts.length === 0) {
    return 'ST'
  }
  const last = parts[parts.length - 1]!
  if (/^\d{1,2}$/.test(last)) {
    return last.padStart(2, '0')
  }
  if (parts.length === 1) {
    return parts[0]!.slice(0, 2).toUpperCase()
  }
  return `${parts[0]![0] ?? ''}${last[0] ?? ''}`.toUpperCase()
}

export function extractInstagramHandle(url: string | null | undefined): string | null {
  if (!url) {
    return null
  }
  try {
    const parsed = new URL(url)
    const segment = parsed.pathname.replace(/^\/+|\/+$/g, '').split('/')[0]
    return segment ? `@${segment}` : null
  } catch {
    return null
  }
}

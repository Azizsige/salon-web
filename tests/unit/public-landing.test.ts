import { describe, expect, it } from 'vitest'
import {
  buildWhatsAppUrl,
  extractInstagramHandle,
  formatDuration,
  formatIdr,
  getNameInitials,
} from '../../tiers/basic/app/utils/formatters'
import { resolvePublicMediaUrl } from '../../tiers/basic/server/services/mediaUrl'

describe('resolvePublicMediaUrl', () => {
  it('returns null for empty keys', () => {
    expect(resolvePublicMediaUrl(null, {})).toBeNull()
    expect(resolvePublicMediaUrl('   ', {})).toBeNull()
  })

  it('passes through local static paths and full URLs unchanged', () => {
    expect(resolvePublicMediaUrl('/images/placeholders/hero-studio.svg', {})).toBe(
      '/images/placeholders/hero-studio.svg',
    )
    expect(resolvePublicMediaUrl('https://cdn.example.com/photo.webp', {})).toBe(
      'https://cdn.example.com/photo.webp',
    )
  })

  it('resolves object keys using active storage provider public base URL', () => {
    expect(
      resolvePublicMediaUrl('gallery/2026/12/sample.webp', {
        storageProvider: 'imagekit',
        imagekit: { urlEndpoint: 'https://ik.imagekit.io/demo/' },
      }),
    ).toBe('https://ik.imagekit.io/demo/gallery/2026/12/sample.webp')

    expect(
      resolvePublicMediaUrl('staff/2026/12/stylist.webp', {
        storageProvider: 'r2',
        r2: { publicUrl: 'https://media.namasalon.com/' },
      }),
    ).toBe('https://media.namasalon.com/staff/2026/12/stylist.webp')
  })
})

describe('public landing formatters', () => {
  it('formats IDR prices and durations clearly', () => {
    expect(formatIdr(185000)).toBe('Rp 185.000')
    expect(formatDuration(45)).toBe('45 mnt')
    expect(formatDuration(60)).toBe('1 jam')
    expect(formatDuration(150)).toBe('2 jam 30 mnt')
  })

  it('builds valid WhatsApp deep links and extracts Instagram handles', () => {
    expect(buildWhatsAppUrl('+62 812-3456-7890', 'Halo')).toBe(
      'https://wa.me/6281234567890?text=Halo',
    )
    expect(extractInstagramHandle('https://instagram.com/kalahairstudio/')).toBe('@kalahairstudio')
    expect(extractInstagramHandle('invalid-url')).toBeNull()
  })

  it('computes clean initials for both real and placeholder stylist names', () => {
    expect(getNameInitials('Nadia Putri')).toBe('NP')
    expect(getNameInitials('Stylist 01 (Contoh)')).toBe('01')
    expect(getNameInitials('[Placeholder Stylist 1]')).toBe('01')
  })
})

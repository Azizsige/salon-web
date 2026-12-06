import { siteSettingsInputSchema, type SiteSettingsInput } from '../../../../../../shared/schemas/adminContent'
import type { AdminSiteSettings } from '../../../../../../shared/types/admin'

export type SettingsTabKey = 'umum' | 'kontak' | 'lokasi' | 'tampilan' | 'seo'

export interface SettingsFormState {
  salonName: string
  heroTitle: string
  heroSubtitle: string
  aboutText: string
  whatsappLocal: string
  phone: string
  instagramHandle: string
  address: string
  mapsLinkUrl: string
  mapsEmbedUrl: string
  openingHoursText: string
  timezone: 'Asia/Jakarta' | 'Asia/Makassar' | 'Asia/Jayapura'
  seoTitle: string
  seoDescription: string
}

export const SETTINGS_TABS: { key: SettingsTabKey, label: string }[] = [
  { key: 'umum', label: 'Umum' },
  { key: 'kontak', label: 'Kontak' },
  { key: 'lokasi', label: 'Lokasi & jam' },
  { key: 'tampilan', label: 'Tampilan' },
  { key: 'seo', label: 'SEO' },
]

export const emptySettingsForm = (): SettingsFormState => ({
  salonName: '', heroTitle: '', heroSubtitle: '', aboutText: '', whatsappLocal: '', phone: '', instagramHandle: '', address: '', mapsLinkUrl: '', mapsEmbedUrl: '', openingHoursText: '', timezone: 'Asia/Jakarta', seoTitle: '', seoDescription: '',
})

export function normalizeLocalWa(raw: string): string {
  let digits = raw.replace(/\D/g, '')
  if (digits.startsWith('62')) digits = digits.slice(2)
  if (digits.startsWith('0')) digits = digits.slice(1)
  return digits
}

export function extractIgSlug(url: string | null): string {
  if (!url) return ''
  return url.trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/\/.*$/, '')
}

export function toFormState(s: AdminSiteSettings): SettingsFormState {
  return {
    salonName: s.salonName, heroTitle: s.heroTitle, heroSubtitle: s.heroSubtitle, aboutText: s.aboutText,
    whatsappLocal: normalizeLocalWa(s.whatsappNumber), phone: s.phone ?? '', instagramHandle: extractIgSlug(s.instagramUrl),
    address: s.address, mapsLinkUrl: s.mapsLinkUrl ?? '', mapsEmbedUrl: s.mapsEmbedUrl ?? '', openingHoursText: s.openingHoursText ?? '',
    timezone: s.timezone, seoTitle: s.seoTitle ?? '', seoDescription: s.seoDescription ?? '',
  }
}

export function toSettingsPayload(f: SettingsFormState): SiteSettingsInput {
  const ig = extractIgSlug(f.instagramHandle)
  return {
    salonName: f.salonName.trim(), heroTitle: f.heroTitle.trim(), heroSubtitle: f.heroSubtitle.trim(), aboutText: f.aboutText.trim(),
    whatsappNumber: `62${normalizeLocalWa(f.whatsappLocal)}`, phone: f.phone.trim() || null, instagramUrl: ig ? `https://instagram.com/${ig}` : null,
    address: f.address.trim(), mapsLinkUrl: f.mapsLinkUrl.trim() || null, mapsEmbedUrl: f.mapsEmbedUrl.trim() || null,
    openingHoursText: f.openingHoursText.trim() || null, seoTitle: f.seoTitle.trim() || null, seoDescription: f.seoDescription.trim() || null,
    timezone: f.timezone,
  }
}

const PROGRESS_FIELDS: { key: keyof SettingsFormState, label: string, tab: SettingsTabKey }[] = [
  { key: 'salonName', label: 'Nama salon', tab: 'umum' }, { key: 'heroTitle', label: 'Judul utama', tab: 'umum' },
  { key: 'heroSubtitle', label: 'Subjudul', tab: 'umum' }, { key: 'aboutText', label: 'Tentang salon', tab: 'umum' },
  { key: 'whatsappLocal', label: 'WhatsApp', tab: 'kontak' }, { key: 'instagramHandle', label: 'Instagram', tab: 'kontak' },
  { key: 'address', label: 'Alamat', tab: 'lokasi' }, { key: 'mapsLinkUrl', label: 'Tautan Google Maps', tab: 'lokasi' },
  { key: 'openingHoursText', label: 'Jam buka', tab: 'lokasi' }, { key: 'seoTitle', label: 'Judul SEO', tab: 'seo' },
  { key: 'seoDescription', label: 'Deskripsi SEO', tab: 'seo' },
]

export function computeProfileProgress(f: SettingsFormState) {
  const missing = PROGRESS_FIELDS.filter(item => !String(f[item.key] ?? '').trim())
  return { percent: Math.round(((PROGRESS_FIELDS.length - missing.length) / PROGRESS_FIELDS.length) * 100), missing }
}

const FIELD_TAB: Record<string, SettingsTabKey> = { salonName: 'umum', heroTitle: 'umum', heroSubtitle: 'umum', aboutText: 'umum', whatsappNumber: 'kontak', phone: 'kontak', instagramUrl: 'kontak', address: 'lokasi', mapsLinkUrl: 'lokasi', mapsEmbedUrl: 'lokasi', openingHoursText: 'lokasi', timezone: 'lokasi', seoTitle: 'seo', seoDescription: 'seo' }

export function validateSettingsForm(f: SettingsFormState) {
  const parsed = siteSettingsInputSchema.safeParse(toSettingsPayload(f))
  if (parsed.success) return { ok: true as const, data: parsed.data, errors: {} as Record<string, string>, errorTabs: new Set<SettingsTabKey>() }
  const errors: Record<string, string> = {}
  const errorTabs = new Set<SettingsTabKey>()
  for (const [k, msgs] of Object.entries(parsed.error.flatten().fieldErrors)) {
    if (!msgs?.length) continue
    errors[k === 'whatsappNumber' ? 'whatsappLocal' : k] = msgs[0]!
    if (FIELD_TAB[k]) errorTabs.add(FIELD_TAB[k]!)
  }
  return { ok: false as const, errors, errorTabs }
}

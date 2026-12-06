import { eq } from 'drizzle-orm'
import type { SiteSettingsInput } from '../../../../shared/schemas/adminContent'
import type { AdminSiteSettings } from '../../../../shared/types/admin'
import type { useDb } from '../db'
import { siteSettings } from '../db/schema'
import { throwApiError } from '../utils/apiResponse'
import { normalizeWhatsappNumber } from '../utils/validation'

type Db = ReturnType<typeof useDb>
type Tz = AdminSiteSettings['timezone']
const VALID_TIMEZONES: Tz[] = ['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura']
const toTimezone = (v: string): Tz => VALID_TIMEZONES.includes(v as Tz) ? (v as Tz) : 'Asia/Jakarta'

function mapSettings(row: typeof siteSettings.$inferSelect): AdminSiteSettings {
  return {
    salonName: row.salonName,
    heroTitle: row.heroTitle,
    heroSubtitle: row.heroSubtitle,
    aboutText: row.aboutText,
    address: row.address,
    mapsEmbedUrl: row.mapsEmbedUrl,
    mapsLinkUrl: row.mapsLinkUrl,
    phone: row.phone,
    whatsappNumber: row.whatsappNumber,
    instagramUrl: row.instagramUrl,
    openingHoursText: row.openingHoursText,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    timezone: toTimezone(row.timezone),
  }
}

export async function getAdminSiteSettings(db: Db): Promise<AdminSiteSettings | null> {
  const [row] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1)
  return row ? mapSettings(row) : null
}

export async function upsertAdminSiteSettings(db: Db, input: SiteSettingsInput): Promise<AdminSiteSettings> {
  const normalizedWa = normalizeWhatsappNumber(input.whatsappNumber)
  if (normalizedWa.length < 8) {
    throwApiError(422, 'Nomor WhatsApp harus terdiri dari minimal 8 digit angka.')
  }

  const values = {
    salonName: input.salonName,
    heroTitle: input.heroTitle,
    heroSubtitle: input.heroSubtitle,
    aboutText: input.aboutText,
    address: input.address,
    mapsEmbedUrl: input.mapsEmbedUrl ?? null,
    mapsLinkUrl: input.mapsLinkUrl ?? null,
    phone: input.phone ?? null,
    whatsappNumber: normalizedWa,
    instagramUrl: input.instagramUrl ?? null,
    openingHoursText: input.openingHoursText ?? null,
    seoTitle: input.seoTitle ?? null,
    seoDescription: input.seoDescription ?? null,
    timezone: input.timezone,
    updatedAt: new Date(),
  }

  const [saved] = await db
    .insert(siteSettings)
    .values({ id: 1, ...values })
    .onConflictDoUpdate({ target: siteSettings.id, set: values })
    .returning()

  return mapSettings(saved!)
}

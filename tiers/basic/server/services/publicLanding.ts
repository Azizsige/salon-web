import { and, asc, desc, eq, sql } from 'drizzle-orm'
import type { PublicLandingPayload } from '../../../../shared/types/publicLanding'
import type { useDb } from '../db'
import {
  galleryItems,
  serviceCategories,
  services,
  siteSettings,
  staff,
  testimonials,
} from '../db/schema'
import { resolvePublicMediaUrl, type MediaUrlConfig } from './mediaUrl'

type DbInstance = ReturnType<typeof useDb>

export async function getPublicLandingData(
  db: DbInstance,
  mediaConfig: MediaUrlConfig,
): Promise<PublicLandingPayload> {
  const [settingsRows, categoryRows, serviceRows, staffRows, galleryRows, testimonialRows] =
    await Promise.all([
      db.select().from(siteSettings).where(eq(siteSettings.id, 1)).limit(1),
      db.select().from(serviceCategories).where(eq(serviceCategories.isActive, true)).orderBy(asc(serviceCategories.sortOrder), asc(serviceCategories.name)),
      db.select().from(services).where(eq(services.isActive, true)).orderBy(asc(services.sortOrder), asc(services.name)),
      db.select().from(staff).where(eq(staff.isActive, true)).orderBy(asc(staff.sortOrder), asc(staff.name)),
      db.select().from(galleryItems).where(eq(galleryItems.isActive, true)).orderBy(asc(galleryItems.sortOrder), asc(galleryItems.createdAt)),
      db.select().from(testimonials).where(and(eq(testimonials.isActive, true), sql`lower(trim(coalesce(${testimonials.source}, ''))) <> 'contoh demo'`)).orderBy(desc(testimonials.isFeatured), asc(testimonials.sortOrder), desc(testimonials.createdAt)),
    ])

  const serviceNameById = new Map(serviceRows.map(item => [item.id, item.name]))
  const staffNameById = new Map(staffRows.map(item => [item.id, item.name]))
  const servicesByCategory = new Map<string, typeof serviceRows>()

  for (const item of serviceRows) {
    const group = servicesByCategory.get(item.categoryId) ?? []
    group.push(item)
    servicesByCategory.set(item.categoryId, group)
  }

  const raw = settingsRows[0] ?? null
  const settings = raw
    ? {
        salonName: raw.salonName, heroTitle: raw.heroTitle, heroSubtitle: raw.heroSubtitle, aboutText: raw.aboutText,
        address: raw.address, mapsEmbedUrl: raw.mapsEmbedUrl, mapsLinkUrl: raw.mapsLinkUrl, phone: raw.phone,
        whatsappNumber: raw.whatsappNumber, instagramUrl: raw.instagramUrl, openingHoursText: raw.openingHoursText,
        seoTitle: raw.seoTitle, seoDescription: raw.seoDescription, timezone: raw.timezone,
      }
    : null

  return {
    settings,
    categories: categoryRows
      .map(cat => ({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        services: (servicesByCategory.get(cat.id) ?? []).map(({ id, categoryId, name, description, priceIdr, durationMinutes }) => ({
          id, categoryId, name, description, priceIdr, durationMinutes,
        })),
      }))
      .filter(cat => cat.services.length > 0),
    staff: staffRows.map(({ id, name, roleTitle, bio, photoObjectKey }) => ({
      id, name, roleTitle, bio, photoUrl: resolvePublicMediaUrl(photoObjectKey, mediaConfig),
    })),
    gallery: galleryRows
      .map((item) => {
        const imageUrl = resolvePublicMediaUrl(item.objectKey, mediaConfig)
        if (!imageUrl) return null
        return {
          id: item.id,
          imageUrl,
          caption: item.caption,
          serviceName: item.serviceId ? (serviceNameById.get(item.serviceId) ?? null) : null,
          staffName: item.staffId ? (staffNameById.get(item.staffId) ?? null) : null,
        }
      })
      .filter((item): item is NonNullable<typeof item> => item !== null),
    testimonials: testimonialRows.map(({ id, customerName, rating, content, source, sourceUrl, reviewedAt, serviceId, isFeatured }) => ({
      id,
      customerName,
      rating,
      content,
      source,
      sourceUrl,
      reviewedAt,
      serviceName: serviceId ? (serviceNameById.get(serviceId) ?? null) : null,
      isFeatured,
    })),
  }
}

import { sql } from 'drizzle-orm'
import { check, pgTable, smallint, text, timestamp, varchar } from 'drizzle-orm/pg-core'

export const siteSettings = pgTable(
  'site_settings',
  {
    id: smallint('id').default(1).primaryKey(),
    salonName: varchar('salon_name', { length: 120 }).notNull(),
    heroTitle: varchar('hero_title', { length: 160 }).notNull(),
    heroSubtitle: text('hero_subtitle').notNull(),
    aboutText: text('about_text').notNull(),
    address: text('address').notNull(),
    mapsEmbedUrl: text('maps_embed_url'),
    mapsLinkUrl: text('maps_link_url'),
    phone: varchar('phone', { length: 30 }),
    whatsappNumber: varchar('whatsapp_number', { length: 20 }).notNull(),
    instagramUrl: text('instagram_url'),
    openingHoursText: text('opening_hours_text'),
    seoTitle: varchar('seo_title', { length: 120 }),
    seoDescription: varchar('seo_description', { length: 300 }),
    timezone: varchar('timezone', { length: 50 }).default('Asia/Jakarta').notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  table => [check('site_settings_singleton_chk', sql`${table.id} = 1`)],
)

import { sql } from 'drizzle-orm'
import {
  boolean,
  check,
  date,
  index,
  integer,
  pgTable,
  smallint,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'
import { services } from './services'

export const testimonials = pgTable(
  'testimonials',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    customerName: varchar('customer_name', { length: 100 }).notNull(),
    rating: smallint('rating').default(5).notNull(),
    content: text('content').notNull(),
    source: varchar('source', { length: 50 }),
    sourceUrl: varchar('source_url', { length: 500 }),
    reviewedAt: date('reviewed_at', { mode: 'string' }),
    serviceId: uuid('service_id').references(() => services.id, { onDelete: 'set null' }),
    isActive: boolean('is_active').default(true).notNull(),
    isFeatured: boolean('is_featured').default(false).notNull(),
    sortOrder: integer('sort_order').default(0).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  table => [
    check('testimonials_rating_range_chk', sql`${table.rating} BETWEEN 1 AND 5`),
    index('testimonials_active_sort_idx').on(table.isActive, table.sortOrder),
  ],
)

import {
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from 'drizzle-orm/pg-core'
import { services } from './services'

export const bookingStatusEnum = pgEnum('booking_status', [
  'pending',
  'confirmed',
  'done',
  'cancelled',
])

export const bookingBaseColumns = {
  id: uuid('id').defaultRandom().primaryKey(),
  bookingCode: varchar('booking_code', { length: 20 }).notNull().unique(),
  serviceId: uuid('service_id')
    .notNull()
    .references(() => services.id, { onDelete: 'restrict' }),
  serviceNameSnapshot: varchar('service_name_snapshot', { length: 120 }).notNull(),
  servicePriceSnapshot: integer('service_price_snapshot').notNull(),
  serviceDurationSnapshot: integer('service_duration_snapshot').notNull(),
  customerName: varchar('customer_name', { length: 120 }).notNull(),
  customerWhatsapp: varchar('customer_whatsapp', { length: 20 }).notNull(),
  requestedDate: date('requested_date').notNull(),
  requestedTime: varchar('requested_time', { length: 5 }).notNull(),
  notes: text('notes'),
  status: bookingStatusEnum('status').default('pending').notNull(),
  cancelledReason: varchar('cancelled_reason', { length: 200 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
}

export const bookings = pgTable(
  'bookings',
  bookingBaseColumns,
  table => [
    index('bookings_status_date_idx').on(table.status, table.requestedDate),
    index('bookings_created_at_idx').on(table.createdAt),
  ],
)

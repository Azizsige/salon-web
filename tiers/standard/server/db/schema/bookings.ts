import { sql } from 'drizzle-orm'
import { check, index, pgTable, timestamp, uuid } from 'drizzle-orm/pg-core'
import { bookingBaseColumns } from '../../../../basic/server/db/schema/bookings'
import { staff } from '../../../../basic/server/db/schema/staff'

export const bookings = pgTable(
  'bookings',
  {
    ...bookingBaseColumns,
    staffId: uuid('staff_id').references(() => staff.id, { onDelete: 'restrict' }),
    slotStart: timestamp('slot_start', { withTimezone: true }),
    slotEnd: timestamp('slot_end', { withTimezone: true }),
  },
  table => [
    index('bookings_status_date_idx').on(table.status, table.requestedDate),
    index('bookings_created_at_idx').on(table.createdAt),
    check(
      'bookings_slot_order_chk',
      sql`${table.slotStart} IS NULL OR ${table.slotEnd} IS NULL OR ${table.slotEnd} > ${table.slotStart}`,
    ),
    index('bookings_staff_slot_idx')
      .on(table.staffId, table.slotStart)
      .where(sql`${table.status} <> 'cancelled'`),
    index('bookings_slot_status_idx').on(table.slotStart, table.status),
    index('bookings_service_status_idx').on(table.serviceId, table.status),
  ],
)

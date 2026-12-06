import { count, eq, sql } from 'drizzle-orm'
import type { AdminBookingsQuery, AdminBookingStatusInput } from '../../../../shared/schemas/booking'
import type { AdminBookingCounts, AdminBookingItem } from '../../../../shared/types/booking'
import { useDb } from '../db'
import { bookings } from '../db/schema/bookings'
import { siteSettings } from '../db/schema/siteSettings'
import { throwApiError } from '../utils/apiResponse'
import { buildBookingOrder, buildBookingWhere, mapBookingRow } from './adminBookingQueries'

export async function listAdminBookings(query: AdminBookingsQuery) {
  const db = useDb()
  const whereClause = buildBookingWhere(query)
  const orderBy = buildBookingOrder(query.sort)

  const [totalRow] = await db.select({ total: count() }).from(bookings).where(whereClause)
  const [countsRow] = await db
    .select({
      all: count(),
      pending: sql<number>`count(*) filter (where ${bookings.status} = 'pending')::int`,
      confirmed: sql<number>`count(*) filter (where ${bookings.status} = 'confirmed')::int`,
      done: sql<number>`count(*) filter (where ${bookings.status} = 'done')::int`,
      cancelled: sql<number>`count(*) filter (where ${bookings.status} = 'cancelled')::int`,
    })
    .from(bookings)

  const rows = await db
    .select()
    .from(bookings)
    .where(whereClause)
    .orderBy(...orderBy)
    .limit(query.limit)
    .offset((query.page - 1) * query.limit)

  const [settingsRow] = await db
    .select({ salonName: siteSettings.salonName, whatsappNumber: siteSettings.whatsappNumber })
    .from(siteSettings)
    .where(eq(siteSettings.id, 1))

  const bookingCounts: AdminBookingCounts = {
    all: countsRow?.all ?? 0,
    pending: countsRow?.pending ?? 0,
    confirmed: countsRow?.confirmed ?? 0,
    done: countsRow?.done ?? 0,
    cancelled: countsRow?.cancelled ?? 0,
  }

  return {
    items: rows.map(mapBookingRow),
    total: totalRow?.total ?? 0,
    bookingCounts,
    salon: {
      salonName: settingsRow?.salonName || 'Studio Salon',
      whatsappNumber: settingsRow?.whatsappNumber || '',
    },
  }
}

export async function updateAdminBookingStatus(id: string, input: AdminBookingStatusInput): Promise<AdminBookingItem> {
  const db = useDb()
  const [updated] = await db
    .update(bookings)
    .set({
      status: input.status,
      cancelledReason: input.status === 'cancelled' ? (input.cancelledReason ?? null) : null,
      updatedAt: new Date(),
    })
    .where(eq(bookings.id, id))
    .returning()

  if (!updated) throwApiError(404, 'Data booking tidak ditemukan.')
  return mapBookingRow(updated)
}

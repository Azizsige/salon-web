import { and, asc, desc, eq, ilike, or } from 'drizzle-orm'
import type { AdminBookingsQuery } from '../../../../shared/schemas/booking'
import type { AdminBookingItem } from '../../../../shared/types/booking'
import { bookings } from '../db/schema/bookings'

export function mapBookingRow(row: typeof bookings.$inferSelect): AdminBookingItem {
  return {
    id: row.id,
    bookingCode: row.bookingCode,
    serviceId: row.serviceId,
    serviceNameSnapshot: row.serviceNameSnapshot,
    servicePriceSnapshot: row.servicePriceSnapshot,
    serviceDurationSnapshot: row.serviceDurationSnapshot,
    customerName: row.customerName,
    customerWhatsapp: row.customerWhatsapp,
    requestedDate: row.requestedDate,
    requestedTime: row.requestedTime,
    notes: row.notes,
    status: row.status,
    cancelledReason: row.cancelledReason,
    createdAt: row.createdAt.toISOString(),
    updatedAt: row.updatedAt.toISOString(),
  }
}

export function buildBookingWhere(query: AdminBookingsQuery) {
  const conditions = []
  if (query.status !== 'all') conditions.push(eq(bookings.status, query.status))
  if (query.date) conditions.push(eq(bookings.requestedDate, query.date))
  if (query.search) {
    const pattern = `%${query.search}%`
    conditions.push(
      or(
        ilike(bookings.bookingCode, pattern),
        ilike(bookings.customerName, pattern),
        ilike(bookings.customerWhatsapp, pattern),
        ilike(bookings.serviceNameSnapshot, pattern),
      ),
    )
  }
  return conditions.length > 0 ? and(...conditions) : undefined
}

export function buildBookingOrder(sort: AdminBookingsQuery['sort']) {
  if (sort === 'tanggalAsc') {
    return [asc(bookings.requestedDate), asc(bookings.requestedTime), desc(bookings.createdAt)]
  }
  if (sort === 'tanggalDesc') {
    return [desc(bookings.requestedDate), desc(bookings.requestedTime), desc(bookings.createdAt)]
  }
  return [desc(bookings.createdAt)]
}

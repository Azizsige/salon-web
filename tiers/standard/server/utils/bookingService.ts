import type { InferInsertModel, InferSelectModel } from 'drizzle-orm'
import type { bookings } from '../db/schema/bookings'

export type StandardBookingRow = InferSelectModel<typeof bookings>
export type StandardBookingInsert = InferInsertModel<typeof bookings>

export interface BookingSpikeResult {
  tier: 'basic' | 'standard'
  mode: string
  extraColumns: Array<keyof StandardBookingRow>
}

export function createBooking(): BookingSpikeResult {
  return {
    tier: 'standard',
    mode: 'slot-checked-transaction',
    extraColumns: ['staffId', 'slotStart', 'slotEnd'],
  }
}

import type { InferInsertModel, InferSelectModel } from 'drizzle-orm'
import type { PublicBookingInput } from '../../../../shared/schemas/booking'
import type { PublicBookingCreated } from '../../../../shared/types/booking'
import { createBooking as createBasicBooking } from '../../../basic/server/utils/bookingService'
import type { bookings } from '../db/schema/bookings'

export type StandardBookingRow = InferSelectModel<typeof bookings>
export type StandardBookingInsert = InferInsertModel<typeof bookings>

// Phase 7 replaces this delegation with slot availability & btree_gist transactional booking.
export async function createBooking(input: PublicBookingInput): Promise<PublicBookingCreated> {
  return createBasicBooking(input)
}

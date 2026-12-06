import { adminBookingStatusSchema } from '../../../../../../shared/schemas/booking'
import { updateAdminBookingStatus } from '../../../services/adminBookings'
import { apiOk } from '../../../utils/apiResponse'
import { parseValidatedBody, requireUuidParam } from '../../../utils/validation'

const STATUS_SUCCESS_LABEL: Record<string, string> = {
  pending: 'Booking dikembalikan ke status Pending.',
  confirmed: 'Booking berhasil dikonfirmasi.',
  done: 'Booking ditandai selesai.',
  cancelled: 'Booking berhasil dibatalkan.',
}

export default defineEventHandler(async (event) => {
  const id = requireUuidParam(event, 'id')
  const body = await parseValidatedBody(event, adminBookingStatusSchema)
  const updated = await updateAdminBookingStatus(id, body)
  return apiOk(updated, STATUS_SUCCESS_LABEL[updated.status] ?? 'Status booking diperbarui.')
})

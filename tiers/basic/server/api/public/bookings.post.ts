import { publicBookingInputSchema } from '../../../../../shared/schemas/booking'
import { apiOk, throwApiError } from '../../utils/apiResponse'
import { assertRateLimit } from '../../utils/rateLimit'
import { isHoneypotTriggered, verifyTurnstileIfConfigured } from '../../utils/turnstile'
import { parseValidatedBody } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  assertRateLimit(event, 'public-booking', 5, 10 * 60 * 1000)

  const input = await parseValidatedBody(
    event,
    publicBookingInputSchema,
    'Periksa kembali data booking yang Anda masukkan.',
  )

  if (isHoneypotTriggered(input.website)) {
    throwApiError(400, 'Permintaan tidak dapat diproses.')
  }

  await verifyTurnstileIfConfigured(event, input.turnstileToken)

  // Auto-imported from server/utils/bookingService.ts so Standard layer can override cleanly.
  const created = await createBooking(input)

  setResponseStatus(event, 201)
  return apiOk(created, 'Permintaan booking berhasil dikirim.')
})

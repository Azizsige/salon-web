import { and, eq } from 'drizzle-orm'
import type { PublicBookingInput } from '../../../../shared/schemas/booking'
import type { PublicBookingCreated } from '../../../../shared/types/booking'
import { useDb } from '../db'
import { bookings } from '../db/schema/bookings'
import { services } from '../db/schema/services'
import { siteSettings } from '../db/schema/siteSettings'
import { throwApiError } from './apiResponse'
import { generateBookingCode, isBookingDateAllowed } from './bookingHelpers'
import { getPgErrorCode, normalizeWhatsappNumber } from './validation'

// Extension point: overridden by tiers/standard/server/utils/bookingService.ts in Standard builds.
export async function createBooking(input: PublicBookingInput): Promise<PublicBookingCreated> {
  const db = useDb()
  const [settingsRow] = await db.select().from(siteSettings).where(eq(siteSettings.id, 1))
  const timezone = settingsRow?.timezone || 'Asia/Jakarta'

  if (!isBookingDateAllowed(input.requestedDate, timezone)) {
    throwApiError(422, 'Tanggal permintaan sudah berlalu. Pilih hari ini atau tanggal mendatang.', {
      requestedDate: ['Pilih tanggal hari ini atau tanggal mendatang.'],
    })
  }

  const [service] = await db
    .select()
    .from(services)
    .where(and(eq(services.id, input.serviceId), eq(services.isActive, true)))

  if (!service) {
    throwApiError(404, 'Layanan yang dipilih tidak ditemukan atau sedang tidak aktif.', {
      serviceId: ['Pilih layanan aktif yang tersedia.'],
    })
  }

  const normalizedWa = normalizeWhatsappNumber(input.customerWhatsapp)

  for (let attempt = 0; attempt < 3; attempt++) {
    const bookingCode = generateBookingCode(input.requestedDate)
    try {
      const [created] = await db
        .insert(bookings)
        .values({
          bookingCode,
          serviceId: service.id,
          serviceNameSnapshot: service.name,
          servicePriceSnapshot: service.priceIdr,
          serviceDurationSnapshot: service.durationMinutes,
          customerName: input.customerName,
          customerWhatsapp: normalizedWa,
          requestedDate: input.requestedDate,
          requestedTime: input.requestedTime,
          notes: input.notes ?? null,
          status: 'pending',
        })
        .returning()

      if (!created) throwApiError(500, 'Gagal menyimpan permintaan booking.')

      return {
        id: created.id,
        bookingCode: created.bookingCode,
        serviceId: created.serviceId,
        serviceName: created.serviceNameSnapshot,
        servicePriceIdr: created.servicePriceSnapshot,
        serviceDurationMinutes: created.serviceDurationSnapshot,
        customerName: created.customerName,
        customerWhatsapp: created.customerWhatsapp,
        requestedDate: created.requestedDate,
        requestedTime: created.requestedTime,
        notes: created.notes,
        status: created.status,
        salonName: settingsRow?.salonName || 'Studio Salon',
        salonWhatsapp: settingsRow?.whatsappNumber || '',
      }
    } catch (err: unknown) {
      if (getPgErrorCode(err) === '23505' && attempt < 2) continue
      throw err
    }
  }

  throwApiError(500, 'Gagal membuat kode booking unik. Silakan coba kembali.')
}

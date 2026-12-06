import { beforeEach, describe, expect, it } from 'vitest'
import { adminBookingsQuerySchema, adminBookingStatusSchema, publicBookingInputSchema } from '../../shared/schemas/booking'
import { buildAdminConfirmWaUrl, buildCustomerBookingWaUrl, formatBookingDate } from '../../tiers/basic/app/features/booking/utils/bookingStatus'
import { isAdminApiPath } from '../../tiers/basic/server/utils/adminGuard'
import { generateBookingCode, getTodayIsoInTimezone, isBookingDateAllowed } from '../../tiers/basic/server/utils/bookingHelpers'
import { checkRateLimit, resetRateLimits } from '../../tiers/basic/server/utils/rateLimit'
import { isHoneypotTriggered } from '../../tiers/basic/server/utils/turnstile'

const VALID_UUID = '123e4567-e89b-42d3-a456-426614174000'

describe('public booking validation and anti-spam', () => {
  beforeEach(() => resetRateLimits())

  it('accepts valid booking input and normalizes optional fields', () => {
    const ok = publicBookingInputSchema.parse({
      serviceId: VALID_UUID,
      requestedDate: '2026-12-20',
      requestedTime: '14:30',
      customerName: 'Nadia Demo',
      customerWhatsapp: '0812-3456-7890',
      notes: '  Konsultasi layer  ',
    })
    expect(ok).toMatchObject({
      serviceId: VALID_UUID,
      requestedDate: '2026-12-20',
      requestedTime: '14:30',
      customerName: 'Nadia Demo',
      notes: 'Konsultasi layer',
      website: '',
    })
  })

  it('rejects invalid serviceId, calendar date, time, name, and phone', () => {
    expect(publicBookingInputSchema.safeParse({
      serviceId: 'not-a-uuid',
      requestedDate: '2026-02-30',
      requestedTime: '25:99',
      customerName: 'A',
      customerWhatsapp: '1234',
    }).success).toBe(false)
  })

  it('detects honeypot spam submissions', () => {
    expect(isHoneypotTriggered('')).toBe(false)
    expect(isHoneypotTriggered('   ')).toBe(false)
    expect(isHoneypotTriggered('https://spam.example')).toBe(true)
  })

  it('enforces sliding-window rate limits per key', () => {
    const t0 = 1_700_000_000_000
    expect(checkRateLimit('booking:1.1.1.1', 2, 60_000, t0).allowed).toBe(true)
    expect(checkRateLimit('booking:1.1.1.1', 2, 60_000, t0 + 1000).allowed).toBe(true)
    const blocked = checkRateLimit('booking:1.1.1.1', 2, 60_000, t0 + 2000)
    expect(blocked.allowed).toBe(false)
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0)
    expect(checkRateLimit('booking:1.1.1.1', 2, 60_000, t0 + 61_000).allowed).toBe(true)
  })
})

describe('booking helpers, WhatsApp links, and admin schemas', () => {
  it('generates formatted booking codes and validates salon timezone date', () => {
    const code = generateBookingCode('2026-12-20')
    expect(code).toMatch(/^SLN-261220-[A-Z2-9]{4}$/)
    const refDate = new Date('2026-12-06T03:00:00Z')
    expect(getTodayIsoInTimezone('Asia/Jakarta', refDate)).toBe('2026-12-06')
    expect(isBookingDateAllowed('2026-12-06', 'Asia/Jakarta', refDate)).toBe(true)
    expect(isBookingDateAllowed('2026-12-05', 'Asia/Jakarta', refDate)).toBe(false)
  })

  it('builds ready-to-send WhatsApp confirmation URLs and validates admin payloads', () => {
    expect(formatBookingDate('2026-12-20')).toBe('20 Des 2026')
    const base = {
      id: VALID_UUID, bookingCode: 'SLN-261220-AB23', serviceId: VALID_UUID,
      customerName: 'Tamu Demo', customerWhatsapp: '6281200000001',
      requestedDate: '2026-12-20', requestedTime: '10:00', notes: null, status: 'pending' as const,
    }
    const waAdmin = buildAdminConfirmWaUrl({
      ...base, serviceNameSnapshot: 'Haircut + Blow', servicePriceSnapshot: 185000, serviceDurationSnapshot: 60,
      cancelledReason: null, createdAt: '2026-12-06T03:00:00Z', updatedAt: '2026-12-06T03:00:00Z',
    }, 'Kala Hair Studio')
    expect(waAdmin).toContain('https://wa.me/6281200000001?text=')
    expect(decodeURIComponent(waAdmin)).toContain('SLN-261220-AB23')

    const waCustomer = buildCustomerBookingWaUrl({
      ...base, serviceName: 'Haircut + Blow', servicePriceIdr: 185000, serviceDurationMinutes: 60,
      salonName: 'Kala Hair Studio', salonWhatsapp: '6281234567890',
    })
    expect(waCustomer).toContain('https://wa.me/6281234567890?text=')
    expect(adminBookingStatusSchema.parse({ status: 'confirmed' }).status).toBe('confirmed')
    expect(adminBookingsQuerySchema.parse({ status: 'pending', sort: 'tanggalAsc' }).status).toBe('pending')
    expect(isAdminApiPath('/api/admin/bookings')).toBe(true)
    expect(isAdminApiPath(`/api/admin/bookings/${VALID_UUID}`)).toBe(true)
  })
})

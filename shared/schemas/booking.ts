import { z } from 'zod'

export const BOOKING_STATUSES = ['pending', 'confirmed', 'done', 'cancelled'] as const

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/
const TIME_24H_RE = /^(?:[01]\d|2[0-3]):[0-5]\d$/
const WHATSAPP_CHARS_RE = /^[+\d\s\-()]+$/

function isValidCalendarDate(iso: string): boolean {
  if (!ISO_DATE_RE.test(iso)) return false
  const [y, m, d] = iso.split('-').map(Number)
  const dt = new Date(Date.UTC(y!, m! - 1, d!))
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === m! - 1 && dt.getUTCDate() === d
}

const optionalTrimmed = (max: number) =>
  z.string().trim().max(max).optional().nullable().transform(v => (v && v.length > 0 ? v : null))

export const publicBookingInputSchema = z.object({
  serviceId: z.string().uuid('Pilih layanan yang ingin dipesan.'),
  requestedDate: z
    .string()
    .trim()
    .refine(isValidCalendarDate, 'Tanggal permintaan tidak valid (gunakan format YYYY-MM-DD).'),
  requestedTime: z
    .string()
    .trim()
    .regex(TIME_24H_RE, 'Jam permintaan harus berformat HH:MM (contoh 10:30).'),
  customerName: z
    .string()
    .trim()
    .min(2, 'Nama lengkap minimal 2 karakter.')
    .max(120, 'Nama lengkap maksimal 120 karakter.'),
  customerWhatsapp: z
    .string()
    .trim()
    .min(9, 'Nomor WhatsApp minimal 9 digit.')
    .max(20, 'Nomor WhatsApp maksimal 20 karakter.')
    .regex(WHATSAPP_CHARS_RE, 'Nomor WhatsApp hanya boleh berisi angka dan tanda penghubung.')
    .refine((v) => {
      const len = v.replace(/\D/g, '').length
      return len >= 9 && len <= 15
    }, 'Nomor WhatsApp harus terdiri dari 9 hingga 15 digit.'),
  notes: optionalTrimmed(500),
  website: z.string().max(200).optional().default(''),
  turnstileToken: z.string().trim().max(2048).optional().default(''),
})

export const adminBookingStatusSchema = z.object({
  status: z.enum(BOOKING_STATUSES),
  cancelledReason: optionalTrimmed(200),
})

export const adminBookingsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  search: z.string().trim().max(100).optional().default(''),
  status: z.enum(['all', ...BOOKING_STATUSES]).optional().default('all'),
  date: z
    .string()
    .trim()
    .optional()
    .default('')
    .refine(v => v === '' || isValidCalendarDate(v), 'Filter tanggal tidak valid.'),
  sort: z.enum(['terbaru', 'tanggalAsc', 'tanggalDesc']).optional().default('terbaru'),
})

export type PublicBookingInput = z.infer<typeof publicBookingInputSchema>
export type AdminBookingStatusInput = z.infer<typeof adminBookingStatusSchema>
export type AdminBookingsQuery = z.infer<typeof adminBookingsQuerySchema>

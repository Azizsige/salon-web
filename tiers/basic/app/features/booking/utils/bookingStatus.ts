import type { BookingStatus, PublicBookingCreated, AdminBookingItem } from '../../../../../../shared/types/booking'
import { buildWhatsAppUrl, formatIdr } from '../../../utils/formatters'

export interface BookingStatusMeta {
  value: BookingStatus
  label: string
  badgeClass: string
  dotClass: string
}

export const BOOKING_STATUS_META: Record<BookingStatus, BookingStatusMeta> = {
  pending: {
    value: 'pending',
    label: 'Pending',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
    dotClass: 'bg-amber-600',
  },
  confirmed: {
    value: 'confirmed',
    label: 'Dikonfirmasi',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
    dotClass: 'bg-sky-600',
  },
  done: {
    value: 'done',
    label: 'Selesai',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    dotClass: 'bg-emerald-600',
  },
  cancelled: {
    value: 'cancelled',
    label: 'Batal',
    badgeClass: 'border-stone-300 bg-stone-100 text-stone-700',
    dotClass: 'bg-stone-500',
  },
}

export const BOOKING_STATUS_OPTIONS: Array<{ value: BookingStatus, label: string }> = [
  { value: 'pending', label: 'Pending' },
  { value: 'confirmed', label: 'Dikonfirmasi' },
  { value: 'done', label: 'Selesai' },
  { value: 'cancelled', label: 'Batal' },
]

const ID_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export function formatBookingDate(iso: string): string {
  const parts = iso.split('-')
  if (parts.length !== 3) return iso
  const monthIdx = Number(parts[1]) - 1
  return `${Number(parts[2])} ${ID_MONTHS[monthIdx] ?? parts[1]} ${parts[0]}`
}

export function buildAdminConfirmWaUrl(booking: AdminBookingItem, salonName: string): string {
  const greeting = booking.status === 'cancelled'
    ? `Halo ${booking.customerName}, terkait permintaan booking ${booking.bookingCode} di ${salonName}, jadwal pada ${formatBookingDate(booking.requestedDate)} pukul ${booking.requestedTime} kami informasikan batal.${booking.cancelledReason ? ` Catatan: ${booking.cancelledReason}` : ''}`
    : `Halo ${booking.customerName}, permintaan booking Anda di ${salonName} telah kami terima dan konfirmasi.\n\nKode: ${booking.bookingCode}\nLayanan: ${booking.serviceNameSnapshot} (${formatIdr(booking.servicePriceSnapshot)})\nJadwal: ${formatBookingDate(booking.requestedDate)}, pukul ${booking.requestedTime}\n\nMohon hadir 10 menit sebelum jadwal. Balas pesan ini jika ada perubahan.`
  return buildWhatsAppUrl(booking.customerWhatsapp, greeting)
}

export function buildCustomerBookingWaUrl(booking: PublicBookingCreated): string {
  if (!booking.salonWhatsapp) return ''
  const text = `Halo ${booking.salonName}, saya baru mengirim permintaan booking.\n\nKode: ${booking.bookingCode}\nNama: ${booking.customerName}\nLayanan: ${booking.serviceName}\nJadwal: ${formatBookingDate(booking.requestedDate)}, pukul ${booking.requestedTime}`
  return buildWhatsAppUrl(booking.salonWhatsapp, text)
}

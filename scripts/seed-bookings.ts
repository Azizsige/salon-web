export interface DemoBookingSeed {
  bookingCode: string
  serviceIndex: number
  customerName: string
  customerWhatsapp: string
  daysOffset: number
  requestedTime: string
  notes: string | null
  status: 'pending' | 'confirmed' | 'done' | 'cancelled'
  cancelledReason: string | null
}

export function formatOffsetDateIso(daysOffset: number): string {
  const dt = new Date()
  dt.setDate(dt.getDate() + daysOffset)
  const y = dt.getFullYear()
  const m = String(dt.getMonth() + 1).padStart(2, '0')
  const d = String(dt.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export const SEED_DEMO_BOOKINGS: readonly DemoBookingSeed[] = [
  {
    bookingCode: 'SLN-DEMO-0001',
    serviceIndex: 0,
    customerName: 'Tamu Demo 01',
    customerWhatsapp: '6281200000001',
    daysOffset: 1,
    requestedTime: '10:30',
    notes: 'Ingin konsultasi potongan layer medium sebelum mulai.',
    status: 'pending',
    cancelledReason: null,
  },
  {
    bookingCode: 'SLN-DEMO-0002',
    serviceIndex: 4,
    customerName: 'Tamu Demo 02',
    customerWhatsapp: '6281200000002',
    daysOffset: 2,
    requestedTime: '13:00',
    notes: 'Rambut terakhir diwarnai 6 bulan lalu.',
    status: 'confirmed',
    cancelledReason: null,
  },
  {
    bookingCode: 'SLN-DEMO-0003',
    serviceIndex: 7,
    customerName: 'Tamu Demo 03',
    customerWhatsapp: '6281200000003',
    daysOffset: -1,
    requestedTime: '15:00',
    notes: null,
    status: 'done',
    cancelledReason: null,
  },
  {
    bookingCode: 'SLN-DEMO-0004',
    serviceIndex: 2,
    customerName: 'Tamu Demo 04',
    customerWhatsapp: '6281200000004',
    daysOffset: 0,
    requestedTime: '16:30',
    notes: 'Minta jadwal ulang ke akhir pekan.',
    status: 'cancelled',
    cancelledReason: 'Pelanggan menjadwalkan ulang via WhatsApp.',
  },
] as const

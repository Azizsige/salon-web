export type BookingStatus = 'pending' | 'confirmed' | 'done' | 'cancelled'

export interface PublicBookingCreated {
  id: string
  bookingCode: string
  serviceId: string
  serviceName: string
  servicePriceIdr: number
  serviceDurationMinutes: number
  customerName: string
  customerWhatsapp: string
  requestedDate: string
  requestedTime: string
  notes: string | null
  status: BookingStatus
  salonName: string
  salonWhatsapp: string
}

export interface AdminBookingItem {
  id: string
  bookingCode: string
  serviceId: string
  serviceNameSnapshot: string
  servicePriceSnapshot: number
  serviceDurationSnapshot: number
  customerName: string
  customerWhatsapp: string
  requestedDate: string
  requestedTime: string
  notes: string | null
  status: BookingStatus
  cancelledReason: string | null
  createdAt: string
  updatedAt: string
}

export interface AdminBookingCounts {
  all: number
  pending: number
  confirmed: number
  done: number
  cancelled: number
}

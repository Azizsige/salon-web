import type { AdminBookingCounts } from './booking'

export interface ApiPaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiFilterMeta {
  search?: string
  categoryId?: string | null
  serviceId?: string | null
  staffId?: string | null
  source?: string | null
  status?: string | null
  rating?: number | string | null
  date?: string | null
  sort?: string
}

export interface ApiStatusCounts {
  all: number
  active: number
  inactive: number
}

export interface ApiTestimonialSummary {
  avgRating: number | null
  realCount: number
  demoCount: number
  featuredCount: number
  maxFeatured: number
}

export interface ApiResponse<T> {
  success: true
  message: string
  data: T
}

export interface ApiPaginatedResponse<T> {
  success: true
  message: string
  data: T[]
  meta: {
    pagination: ApiPaginationMeta
    filters: ApiFilterMeta
    counts?: ApiStatusCounts
    bookingCounts?: AdminBookingCounts
    summary?: ApiTestimonialSummary
    salon?: {
      salonName: string
      whatsappNumber: string
    }
  }
}

export interface ApiErrorPayload {
  success: false
  message: string
  errors?: Record<string, string[] | undefined>
}

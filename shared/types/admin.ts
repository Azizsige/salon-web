export interface AdminCategory {
  id: string
  name: string
  slug: string
  sortOrder: number
  isActive: boolean
  serviceCount: number
}

export interface AdminService {
  id: string
  categoryId: string
  categoryName: string
  name: string
  description: string | null
  priceIdr: number
  durationMinutes: number
  sortOrder: number
  isActive: boolean
  bookingCount: number
}

export interface AdminStaff {
  id: string
  name: string
  roleTitle: string
  bio: string | null
  photoObjectKey: string | null
  photoUrl: string | null
  sortOrder: number
  isActive: boolean
  galleryCount: number
}

export interface AdminGalleryItem {
  id: string
  objectKey: string
  imageUrl: string | null
  caption: string | null
  serviceId: string | null
  serviceName: string | null
  staffId: string | null
  staffName: string | null
  sortOrder: number
  isActive: boolean
}

export interface AdminTestimonial {
  id: string
  customerName: string
  rating: number
  content: string
  source: string | null
  sourceUrl: string | null
  reviewedAt: string | null
  serviceId: string | null
  serviceName: string | null
  sortOrder: number
  isActive: boolean
  isFeatured: boolean
  isDemo: boolean
}

export interface AdminSiteSettings {
  salonName: string
  heroTitle: string
  heroSubtitle: string
  aboutText: string
  address: string
  mapsEmbedUrl: string | null
  mapsLinkUrl: string | null
  phone: string | null
  whatsappNumber: string
  instagramUrl: string | null
  openingHoursText: string | null
  seoTitle: string | null
  seoDescription: string | null
  timezone: 'Asia/Jakarta' | 'Asia/Makassar' | 'Asia/Jayapura'
}

export interface AdminNavEntry {
  key: string
  label: string
  to: string
  icon: string
  badge?: string
  locked?: boolean
}

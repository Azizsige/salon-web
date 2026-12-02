export interface PublicSiteSettings {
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
  timezone: string
}

export interface PublicServiceItem {
  id: string
  categoryId: string
  name: string
  description: string | null
  priceIdr: number
  durationMinutes: number
}

export interface PublicServiceCategory {
  id: string
  name: string
  slug: string
  services: PublicServiceItem[]
}

export interface PublicStaffMember {
  id: string
  name: string
  roleTitle: string
  bio: string | null
  photoUrl: string | null
}

export interface PublicGalleryItem {
  id: string
  imageUrl: string
  caption: string | null
  serviceName: string | null
  staffName: string | null
}

export interface PublicTestimonial {
  id: string
  customerName: string
  rating: number
  content: string
  source: string | null
}

export interface PublicLandingPayload {
  settings: PublicSiteSettings | null
  categories: PublicServiceCategory[]
  staff: PublicStaffMember[]
  gallery: PublicGalleryItem[]
  testimonials: PublicTestimonial[]
}

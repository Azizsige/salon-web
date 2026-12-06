export const TESTIMONIAL_SOURCES = ['Google Maps', 'Instagram', 'WhatsApp', 'Lainnya'] as const

const AVATAR_TINTS = [
  'bg-[#FCE7F3] text-[#9D174D]',
  'bg-[#FEF3C7] text-[#92400E]',
  'bg-[#DCFCE7] text-[#166534]',
  'bg-[#E0F2FE] text-[#075985]',
  'bg-[#EDE9FE] text-[#5B21B6]',
] as const

const SOURCE_STYLES: Record<string, string> = {
  'google maps': 'bg-[#E0F2FE] text-[#075985]',
  instagram: 'bg-[#FAE8FF] text-[#86198F]',
  whatsapp: 'bg-[#DCFCE7] text-[#166534]',
  'contoh demo': 'bg-[#FEF3C7] text-[#92400E]',
}

const MONTHS_ID = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']

export function getTestimonialInitials(name: string): string {
  const clean = name.replace(/\(.*\)/g, '').trim()
  if (!clean) return '?'
  return clean.split(/\s+/).slice(0, 2).map(w => w[0] ?? '').join('').toUpperCase() || '?'
}

export function getAvatarTintClass(name: string): string {
  let hash = 0
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0
  return AVATAR_TINTS[hash % AVATAR_TINTS.length] ?? AVATAR_TINTS[0]
}

export function getSourceBadgeClass(source: string | null): string {
  const key = (source ?? '').trim().toLowerCase()
  return SOURCE_STYLES[key] ?? 'bg-[#F5F1EA] text-[#57534E]'
}

export function formatReviewDate(iso: string | null): string {
  if (!iso) return 'Tanpa tanggal'
  const parts = iso.split('-')
  if (parts.length !== 3) return iso
  const day = Number(parts[2])
  const month = MONTHS_ID[Number(parts[1]) - 1]
  return month && day ? `${day} ${month} ${parts[0]}` : iso
}

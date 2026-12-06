const CATEGORY_PALETTE = [
  'bg-[#E0F2FE] text-[#075985]',
  'bg-[#FEF3C7] text-[#92400E]',
  'bg-[#DCFCE7] text-[#166534]',
  'bg-[#FCE7F3] text-[#9D174D]',
  'bg-[#EDE9FE] text-[#5B21B6]',
  'bg-[#E0E7FF] text-[#3730A3]',
] as const

const KEYWORD_INDEX: Array<[RegExp, number]> = [
  [/potong|cut|styling|blow/i, 0],
  [/warna|color|balayage|highlight/i, 1],
  [/rawat|treatment|spa|keratin|creambath/i, 2],
]

function hashName(value: string): number {
  let hash = 0
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0
  }
  return hash
}

export function getCategoryBadgeClass(name: string): string {
  const matched = KEYWORD_INDEX.find(([pattern]) => pattern.test(name))
  if (matched) {
    return CATEGORY_PALETTE[matched[1]]!
  }
  return CATEGORY_PALETTE[hashName(name.toLowerCase()) % CATEGORY_PALETTE.length]!
}

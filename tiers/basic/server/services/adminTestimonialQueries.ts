import { and, asc, desc, eq, ilike, lte, or, sql, type SQL } from 'drizzle-orm'
import type { AdminTestimonialsQuery } from '../../../../shared/schemas/adminQuery'
import type { AdminTestimonial } from '../../../../shared/types/admin'
import type { ApiStatusCounts, ApiTestimonialSummary } from '../../../../shared/types/api'
import type { useDb } from '../db'
import { services, testimonials } from '../db/schema'

type Db = ReturnType<typeof useDb>

export const MAX_FEATURED_TESTIMONIALS = 3
export const isDemoSource = (source?: string | null) => (source ?? '').trim().toLowerCase() === 'contoh demo'

const demoSql = sql`lower(trim(coalesce(${testimonials.source}, ''))) = 'contoh demo'`
const notDemoSql = sql`lower(trim(coalesce(${testimonials.source}, ''))) <> 'contoh demo'`

function buildTestimonialWhere(q: AdminTestimonialsQuery): SQL | undefined {
  const parts: SQL[] = []
  if (q.rating === '3below') parts.push(lte(testimonials.rating, 3))
  else if (q.rating && q.rating !== 'all') parts.push(eq(testimonials.rating, Number(q.rating)))
  if (q.status === 'active') parts.push(eq(testimonials.isActive, true))
  if (q.status === 'inactive') parts.push(eq(testimonials.isActive, false))
  if (q.source === 'demo') parts.push(demoSql)
  else if (q.source && q.source !== 'all') parts.push(sql`lower(trim(coalesce(${testimonials.source}, ''))) = ${q.source.toLowerCase()}`)
  if (q.search) {
    const p = `%${q.search}%`
    parts.push(or(ilike(testimonials.customerName, p), ilike(testimonials.content, p), ilike(testimonials.source, p))!)
  }
  return parts.length ? and(...parts) : undefined
}

export async function listAdminTestimonials(
  db: Db,
  q: AdminTestimonialsQuery,
): Promise<{ items: AdminTestimonial[], total: number, counts: ApiStatusCounts, summary: ApiTestimonialSummary }> {
  const where = buildTestimonialWhere(q)
  const order = q.sort === 'terbaru'
    ? [desc(sql`coalesce(${testimonials.reviewedAt}, ${testimonials.createdAt}::date)`), desc(testimonials.createdAt)]
    : q.sort === 'ratingDesc'
      ? [desc(testimonials.rating), desc(testimonials.createdAt)]
      : [asc(testimonials.sortOrder), desc(testimonials.createdAt)]

  const [[{ total = 0 } = {}], [agg], rows] = await Promise.all([
    db.select({ total: sql<number>`count(*)::int` }).from(testimonials).where(where),
    db.select({
      all: sql<number>`count(*)::int`,
      active: sql<number>`count(*) filter (where ${testimonials.isActive} = true)::int`,
      inactive: sql<number>`count(*) filter (where ${testimonials.isActive} = false)::int`,
      demoCount: sql<number>`count(*) filter (where ${demoSql})::int`,
      realCount: sql<number>`count(*) filter (where ${notDemoSql})::int`,
      avgRating: sql<number | null>`round((avg(${testimonials.rating}) filter (where ${notDemoSql}))::numeric, 1)::float`,
      featuredCount: sql<number>`count(*) filter (where ${testimonials.isFeatured} = true and ${notDemoSql})::int`,
    }).from(testimonials),
    db.select({
      id: testimonials.id,
      customerName: testimonials.customerName,
      rating: testimonials.rating,
      content: testimonials.content,
      source: testimonials.source,
      sourceUrl: testimonials.sourceUrl,
      reviewedAt: testimonials.reviewedAt,
      serviceId: testimonials.serviceId,
      serviceName: services.name,
      sortOrder: testimonials.sortOrder,
      isActive: testimonials.isActive,
      isFeatured: testimonials.isFeatured,
    }).from(testimonials).leftJoin(services, eq(testimonials.serviceId, services.id)).where(where).orderBy(...order).limit(q.limit).offset((q.page - 1) * q.limit),
  ])

  return {
    items: rows.map(row => ({ ...row, isDemo: isDemoSource(row.source) })),
    total,
    counts: { all: agg?.all ?? 0, active: agg?.active ?? 0, inactive: agg?.inactive ?? 0 },
    summary: {
      avgRating: agg?.avgRating ?? null,
      realCount: agg?.realCount ?? 0,
      demoCount: agg?.demoCount ?? 0,
      featuredCount: agg?.featuredCount ?? 0,
      maxFeatured: MAX_FEATURED_TESTIMONIALS,
    },
  }
}

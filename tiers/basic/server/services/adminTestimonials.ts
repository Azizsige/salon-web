import { and, eq, ne, sql } from 'drizzle-orm'
import type { TestimonialInput } from '../../../../shared/schemas/adminContent'
import type { useDb } from '../db'
import { testimonials } from '../db/schema'
import { throwApiError } from '../utils/apiResponse'
import { throwFriendlyDbError } from '../utils/validation'
import { isDemoSource, MAX_FEATURED_TESTIMONIALS } from './adminTestimonialQueries'

export { listAdminTestimonials } from './adminTestimonialQueries'

type Db = ReturnType<typeof useDb>

async function assertUniqueTestimonial(db: Db, customerName: string, content: string, excludeId?: string) {
  const match = and(
    sql`lower(trim(${testimonials.customerName})) = ${customerName.trim().toLowerCase()}`,
    sql`lower(trim(${testimonials.content})) = ${content.trim().toLowerCase()}`,
  )!
  const cond = excludeId ? and(match, ne(testimonials.id, excludeId)) : match
  const [dup] = await db.select({ id: testimonials.id }).from(testimonials).where(cond).limit(1)
  if (dup) throwApiError(409, 'Testimoni pelanggan yang sama sudah terdaftar.')
}

async function assertFeaturedCapacity(db: Db, wantFeatured: boolean, excludeId?: string) {
  if (!wantFeatured) return
  const base = eq(testimonials.isFeatured, true)
  const cond = excludeId ? and(base, ne(testimonials.id, excludeId)) : base
  const [{ total = 0 } = {}] = await db.select({ total: sql<number>`count(*)::int` }).from(testimonials).where(cond)
  if (total >= MAX_FEATURED_TESTIMONIALS) {
    throwApiError(409, `Testimoni unggulan sudah mencapai batas ${MAX_FEATURED_TESTIMONIALS}. Lepas salah satu dulu.`)
  }
}

function normalizeFlags(input: TestimonialInput) {
  const demo = isDemoSource(input.source)
  return { isActive: demo ? false : input.isActive, isFeatured: demo ? false : input.isFeatured }
}

export async function createAdminTestimonial(db: Db, input: TestimonialInput) {
  await assertUniqueTestimonial(db, input.customerName, input.content)
  const flags = normalizeFlags(input)
  await assertFeaturedCapacity(db, flags.isFeatured)
  try {
    return await db.transaction(async (tx) => {
      const [{ minOrder = 1 } = {}] = await tx.select({ minOrder: sql<number>`coalesce(min(${testimonials.sortOrder}), 1)::int` }).from(testimonials)
      const delta = minOrder <= 1 ? 2 - minOrder : 1
      await tx.update(testimonials).set({ sortOrder: sql`${testimonials.sortOrder} + ${delta}` })
      const [created] = await tx
        .insert(testimonials)
        .values({ customerName: input.customerName, rating: input.rating, content: input.content, source: input.source ?? null, sourceUrl: input.sourceUrl ?? null, reviewedAt: input.reviewedAt ?? null, serviceId: input.serviceId ?? null, sortOrder: 1, ...flags })
        .returning()
      return created
    })
  } catch (err) { throwFriendlyDbError(err, 'Testimoni') }
}

export async function updateAdminTestimonial(db: Db, id: string, input: TestimonialInput) {
  await assertUniqueTestimonial(db, input.customerName, input.content, id)
  const flags = normalizeFlags(input)
  await assertFeaturedCapacity(db, flags.isFeatured, id)
  try {
    const [updated] = await db
      .update(testimonials)
      .set({ customerName: input.customerName, rating: input.rating, content: input.content, source: input.source ?? null, sourceUrl: input.sourceUrl ?? null, reviewedAt: input.reviewedAt ?? null, serviceId: input.serviceId ?? null, sortOrder: input.sortOrder, ...flags, updatedAt: new Date() })
      .where(eq(testimonials.id, id))
      .returning()
    if (!updated) throwApiError(404, 'Testimoni tidak ditemukan.')
    return updated
  } catch (err) { throwFriendlyDbError(err, 'Testimoni') }
}

export async function deleteAdminTestimonial(db: Db, id: string) {
  try {
    const [deleted] = await db.delete(testimonials).where(eq(testimonials.id, id)).returning({ id: testimonials.id })
    if (!deleted) throwApiError(404, 'Testimoni tidak ditemukan.')
    return deleted
  } catch (err) { throwFriendlyDbError(err, 'Testimoni') }
}

export async function reorderAdminTestimonials(db: Db, ids: string[], offset = 0) {
  const now = new Date()
  await db.transaction(async (tx) => {
    for (const [index, id] of ids.entries()) {
      await tx.update(testimonials).set({ sortOrder: offset + index + 1, updatedAt: now }).where(eq(testimonials.id, id))
    }
  })
  return { updated: ids.length }
}

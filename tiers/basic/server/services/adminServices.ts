import { and, eq, ne, sql } from 'drizzle-orm'
import type { ServiceInput } from '../../../../shared/schemas/adminCatalog'
import type { AdminServicesQuery } from '../../../../shared/schemas/adminQuery'
import type { AdminService } from '../../../../shared/types/admin'
import type { useDb } from '../db'
import { bookings, serviceCategories, services } from '../db/schema'
import { throwApiError } from '../utils/apiResponse'
import { throwFriendlyDbError } from '../utils/validation'
import { buildServiceOrder, buildServiceWhere } from './adminCatalogQueries'

type Db = ReturnType<typeof useDb>

async function assertUniqueServiceName(db: Db, name: string, excludeId?: string) {
  const normalized = name.trim().toLowerCase()
  const cond = excludeId
    ? and(sql`lower(trim(${services.name})) = ${normalized}`, ne(services.id, excludeId))
    : sql`lower(trim(${services.name})) = ${normalized}`
  const [dup] = await db.select({ id: services.id }).from(services).where(cond).limit(1)
  if (dup) throwApiError(409, `Layanan "${name.trim()}" sudah terdaftar. Gunakan nama layanan lain.`)
}

export async function listAdminServices(db: Db, query: AdminServicesQuery): Promise<{ items: AdminService[], total: number }> {
  const where = buildServiceWhere(query)
  const [{ total = 0 } = {}] = await db.select({ total: sql<number>`count(*)::int` }).from(services).where(where)
  const items = await db
    .select({
      id: services.id,
      categoryId: services.categoryId,
      categoryName: serviceCategories.name,
      name: services.name,
      description: services.description,
      priceIdr: services.priceIdr,
      durationMinutes: services.durationMinutes,
      sortOrder: services.sortOrder,
      isActive: services.isActive,
      bookingCount: sql<number>`count(${bookings.id})::int`,
    })
    .from(services)
    .innerJoin(serviceCategories, eq(services.categoryId, serviceCategories.id))
    .leftJoin(bookings, eq(bookings.serviceId, services.id))
    .where(where)
    .groupBy(services.id, serviceCategories.name)
    .orderBy(...buildServiceOrder(query.sort))
    .limit(query.limit)
    .offset((query.page - 1) * query.limit)
  return { items, total }
}

export async function createAdminService(db: Db, input: ServiceInput) {
  await assertUniqueServiceName(db, input.name)
  try {
    return await db.transaction(async (tx) => {
      const [{ minOrder = 1 } = {}] = await tx.select({ minOrder: sql<number>`coalesce(min(${services.sortOrder}), 1)::int` }).from(services)
      const delta = minOrder <= 1 ? 2 - minOrder : 1
      await tx.update(services).set({ sortOrder: sql`${services.sortOrder} + ${delta}` })
      const [created] = await tx
        .insert(services)
        .values({ categoryId: input.categoryId, name: input.name, description: input.description ?? null, priceIdr: input.priceIdr, durationMinutes: input.durationMinutes, sortOrder: 1, isActive: input.isActive })
        .returning()
      return created
    })
  } catch (err) { throwFriendlyDbError(err, 'Layanan') }
}

export async function updateAdminService(db: Db, id: string, input: ServiceInput) {
  await assertUniqueServiceName(db, input.name, id)
  try {
    const [updated] = await db
      .update(services)
      .set({ categoryId: input.categoryId, name: input.name, description: input.description ?? null, priceIdr: input.priceIdr, durationMinutes: input.durationMinutes, ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}), isActive: input.isActive, updatedAt: new Date() })
      .where(eq(services.id, id))
      .returning()
    if (!updated) throwApiError(404, 'Layanan tidak ditemukan.')
    return updated
  } catch (err) { throwFriendlyDbError(err, 'Layanan') }
}

export async function deleteAdminService(db: Db, id: string) {
  try {
    const [deleted] = await db.delete(services).where(eq(services.id, id)).returning({ id: services.id })
    if (!deleted) throwApiError(404, 'Layanan tidak ditemukan.')
    return deleted
  } catch (err) { throwFriendlyDbError(err, 'Layanan') }
}

export async function reorderAdminServices(db: Db, ids: string[], offset = 0) {
  const now = new Date()
  await db.transaction(async (tx) => {
    for (const [index, id] of ids.entries()) {
      await tx.update(services).set({ sortOrder: offset + index + 1, updatedAt: now }).where(eq(services.id, id))
    }
  })
  return { updated: ids.length }
}

import { and, asc, eq, ne, or, sql } from 'drizzle-orm'
import type { ServiceCategoryInput } from '../../../../shared/schemas/adminCatalog'
import type { AdminCategoriesQuery } from '../../../../shared/schemas/adminQuery'
import type { AdminCategory } from '../../../../shared/types/admin'
import type { useDb } from '../db'
import { serviceCategories, services } from '../db/schema'
import { throwApiError } from '../utils/apiResponse'
import { slugifyText, throwFriendlyDbError } from '../utils/validation'
import { buildCategoryWhere } from './adminCatalogQueries'

type Db = ReturnType<typeof useDb>

async function assertUniqueCategory(db: Db, name: string, slug: string, excludeId?: string) {
  const normalized = name.trim().toLowerCase()
  const match = or(sql`lower(trim(${serviceCategories.name})) = ${normalized}`, eq(serviceCategories.slug, slug))!
  const cond = excludeId ? and(match, ne(serviceCategories.id, excludeId)) : match
  const [dup] = await db.select({ id: serviceCategories.id }).from(serviceCategories).where(cond).limit(1)
  if (dup) throwApiError(409, `Kategori "${name.trim()}" atau slug "${slug}" sudah terdaftar.`)
}

export async function listAdminCategories(db: Db, query: AdminCategoriesQuery): Promise<{ items: AdminCategory[], total: number }> {
  const where = buildCategoryWhere(query)
  const [{ total = 0 } = {}] = await db.select({ total: sql<number>`count(*)::int` }).from(serviceCategories).where(where)
  const order = query.sort === 'nama' ? [asc(serviceCategories.name)] : [asc(serviceCategories.sortOrder), asc(serviceCategories.name)]
  const items = await db
    .select({
      id: serviceCategories.id,
      name: serviceCategories.name,
      slug: serviceCategories.slug,
      sortOrder: serviceCategories.sortOrder,
      isActive: serviceCategories.isActive,
      serviceCount: sql<number>`count(${services.id})::int`,
    })
    .from(serviceCategories)
    .leftJoin(services, eq(services.categoryId, serviceCategories.id))
    .where(where)
    .groupBy(serviceCategories.id)
    .orderBy(...order)
    .limit(query.limit)
    .offset((query.page - 1) * query.limit)
  return { items, total }
}

export async function createAdminCategory(db: Db, input: ServiceCategoryInput) {
  const slug = input.slug || slugifyText(input.name)
  if (!slug) throwApiError(422, 'Slug kategori tidak boleh kosong.')
  await assertUniqueCategory(db, input.name, slug)
  try {
    return await db.transaction(async (tx) => {
      const [{ minOrder = 1 } = {}] = await tx.select({ minOrder: sql<number>`coalesce(min(${serviceCategories.sortOrder}), 1)::int` }).from(serviceCategories)
      const delta = minOrder <= 1 ? 2 - minOrder : 1
      await tx.update(serviceCategories).set({ sortOrder: sql`${serviceCategories.sortOrder} + ${delta}` })
      const [created] = await tx.insert(serviceCategories).values({ name: input.name, slug, sortOrder: 1, isActive: input.isActive }).returning()
      return created
    })
  } catch (err) { throwFriendlyDbError(err, 'Kategori layanan') }
}

export async function updateAdminCategory(db: Db, id: string, input: ServiceCategoryInput) {
  const slug = input.slug || slugifyText(input.name)
  if (!slug) throwApiError(422, 'Slug kategori tidak boleh kosong.')
  await assertUniqueCategory(db, input.name, slug, id)
  try {
    const [updated] = await db
      .update(serviceCategories)
      .set({ name: input.name, slug, ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}), isActive: input.isActive, updatedAt: new Date() })
      .where(eq(serviceCategories.id, id))
      .returning()
    if (!updated) throwApiError(404, 'Kategori tidak ditemukan.')
    return updated
  } catch (err) { throwFriendlyDbError(err, 'Kategori layanan') }
}

export async function deleteAdminCategory(db: Db, id: string) {
  try {
    const [deleted] = await db.delete(serviceCategories).where(eq(serviceCategories.id, id)).returning({ id: serviceCategories.id })
    if (!deleted) throwApiError(404, 'Kategori tidak ditemukan.')
    return deleted
  } catch (err) { throwFriendlyDbError(err, 'Kategori layanan') }
}

export async function reorderAdminCategories(db: Db, ids: string[], offset = 0) {
  const now = new Date()
  await db.transaction(async (tx) => {
    for (const [index, id] of ids.entries()) {
      await tx.update(serviceCategories).set({ sortOrder: offset + index + 1, updatedAt: now }).where(eq(serviceCategories.id, id))
    }
  })
  return { updated: ids.length }
}

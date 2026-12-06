import { and, asc, desc, eq, ilike, ne, or, sql, type SQL } from 'drizzle-orm'
import type { StaffInput } from '../../../../shared/schemas/adminCatalog'
import type { AdminStaffQuery } from '../../../../shared/schemas/adminQuery'
import type { AdminStaff } from '../../../../shared/types/admin'
import type { useDb } from '../db'
import { galleryItems, staff } from '../db/schema'
import { throwApiError } from '../utils/apiResponse'
import { throwFriendlyDbError } from '../utils/validation'
import { resolvePublicMediaUrl, type MediaUrlConfig } from './mediaUrl'

type Db = ReturnType<typeof useDb>

function buildStaffWhere(query: AdminStaffQuery): SQL | undefined {
  const parts: SQL[] = []
  if (query.status === 'active') parts.push(eq(staff.isActive, true))
  if (query.status === 'inactive') parts.push(eq(staff.isActive, false))
  if (query.search) {
    const pattern = `%${query.search}%`
    parts.push(or(ilike(staff.name, pattern), ilike(staff.roleTitle, pattern), ilike(staff.bio, pattern))!)
  }
  return parts.length ? and(...parts) : undefined
}

async function assertUniqueStaffName(db: Db, name: string, excludeId?: string) {
  const normalized = name.trim().toLowerCase()
  const cond = excludeId
    ? and(sql`lower(trim(${staff.name})) = ${normalized}`, ne(staff.id, excludeId))
    : sql`lower(trim(${staff.name})) = ${normalized}`
  const [dup] = await db.select({ id: staff.id }).from(staff).where(cond).limit(1)
  if (dup) throwApiError(409, `Stylist "${name.trim()}" sudah terdaftar. Gunakan nama lain.`)
}

export async function listAdminStaff(db: Db, mediaConfig: MediaUrlConfig, query: AdminStaffQuery): Promise<{ items: AdminStaff[], total: number }> {
  const where = buildStaffWhere(query)
  const [{ total = 0 } = {}] = await db.select({ total: sql<number>`count(*)::int` }).from(staff).where(where)
  const order = query.sort === 'nama' ? [asc(staff.name)] : [asc(staff.sortOrder), desc(staff.createdAt)]

  const rows = await db
    .select({ id: staff.id, name: staff.name, roleTitle: staff.roleTitle, bio: staff.bio, photoObjectKey: staff.photoObjectKey, sortOrder: staff.sortOrder, isActive: staff.isActive, galleryCount: sql<number>`count(${galleryItems.id})::int` })
    .from(staff)
    .leftJoin(galleryItems, eq(galleryItems.staffId, staff.id))
    .where(where)
    .groupBy(staff.id)
    .orderBy(...order)
    .limit(query.limit)
    .offset((query.page - 1) * query.limit)

  return { items: rows.map(row => ({ ...row, photoUrl: resolvePublicMediaUrl(row.photoObjectKey, mediaConfig) })), total }
}

export async function createAdminStaff(db: Db, input: StaffInput) {
  await assertUniqueStaffName(db, input.name)
  try {
    return await db.transaction(async (tx) => {
      const [{ minOrder = 1 } = {}] = await tx.select({ minOrder: sql<number>`coalesce(min(${staff.sortOrder}), 1)::int` }).from(staff)
      const delta = minOrder <= 1 ? 2 - minOrder : 1
      await tx.update(staff).set({ sortOrder: sql`${staff.sortOrder} + ${delta}` })
      const [created] = await tx
        .insert(staff)
        .values({ name: input.name, roleTitle: input.roleTitle, bio: input.bio ?? null, photoObjectKey: input.photoObjectKey ?? null, sortOrder: 1, isActive: input.isActive })
        .returning()
      return created
    })
  } catch (err) { throwFriendlyDbError(err, 'Stylist') }
}

export async function updateAdminStaff(db: Db, id: string, input: StaffInput) {
  await assertUniqueStaffName(db, input.name, id)
  try {
    const [updated] = await db
      .update(staff)
      .set({ name: input.name, roleTitle: input.roleTitle, bio: input.bio ?? null, photoObjectKey: input.photoObjectKey ?? null, ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}), isActive: input.isActive, updatedAt: new Date() })
      .where(eq(staff.id, id))
      .returning()
    if (!updated) throwApiError(404, 'Stylist tidak ditemukan.')
    return updated
  } catch (err) { throwFriendlyDbError(err, 'Stylist') }
}

export async function deleteAdminStaff(db: Db, id: string) {
  try {
    const [deleted] = await db.delete(staff).where(eq(staff.id, id)).returning({ id: staff.id })
    if (!deleted) throwApiError(404, 'Stylist tidak ditemukan.')
    return deleted
  } catch (err) { throwFriendlyDbError(err, 'Stylist') }
}

export async function reorderAdminStaff(db: Db, ids: string[], offset = 0) {
  const now = new Date()
  await db.transaction(async (tx) => {
    for (const [index, id] of ids.entries()) {
      await tx.update(staff).set({ sortOrder: offset + index + 1, updatedAt: now }).where(eq(staff.id, id))
    }
  })
  return { updated: ids.length }
}

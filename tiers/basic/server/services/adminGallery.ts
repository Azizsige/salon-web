import { and, asc, desc, eq, ilike, sql, type SQL } from 'drizzle-orm'
import { z } from 'zod'
import type { GalleryItemInput } from '../../../../shared/schemas/adminContent'
import type { AdminGalleryQuery } from '../../../../shared/schemas/adminQuery'
import type { AdminGalleryItem } from '../../../../shared/types/admin'
import type { ApiStatusCounts } from '../../../../shared/types/api'
import type { useDb } from '../db'
import { galleryItems, services, staff } from '../db/schema'
import { throwApiError } from '../utils/apiResponse'
import { throwFriendlyDbError } from '../utils/validation'
import { resolvePublicMediaUrl, type MediaUrlConfig } from './mediaUrl'

type Db = ReturnType<typeof useDb>
const uuidCheck = z.string().uuid()

function buildGalleryWhere(q: AdminGalleryQuery): SQL | undefined {
  const parts: SQL[] = []
  if (q.status === 'active') parts.push(eq(galleryItems.isActive, true))
  if (q.status === 'inactive') parts.push(eq(galleryItems.isActive, false))
  if (q.serviceId !== 'all' && uuidCheck.safeParse(q.serviceId).success) parts.push(eq(galleryItems.serviceId, q.serviceId))
  if (q.staffId !== 'all' && uuidCheck.safeParse(q.staffId).success) parts.push(eq(galleryItems.staffId, q.staffId))
  if (q.search) parts.push(ilike(galleryItems.caption, `%${q.search}%`))
  return parts.length ? and(...parts) : undefined
}

export async function listAdminGallery(db: Db, mediaConfig: MediaUrlConfig, q: AdminGalleryQuery): Promise<{ items: AdminGalleryItem[], total: number, counts: ApiStatusCounts }> {
  const where = buildGalleryWhere(q)
  const [[{ total = 0 } = {}], [rawCounts]] = await Promise.all([
    db.select({ total: sql<number>`count(*)::int` }).from(galleryItems).where(where),
    db.select({
      all: sql<number>`count(*)::int`,
      active: sql<number>`count(*) filter (where ${galleryItems.isActive} = true)::int`,
      inactive: sql<number>`count(*) filter (where ${galleryItems.isActive} = false)::int`,
    }).from(galleryItems),
  ])

  const rows = await db
    .select({ id: galleryItems.id, objectKey: galleryItems.objectKey, caption: galleryItems.caption, serviceId: galleryItems.serviceId, serviceName: services.name, staffId: galleryItems.staffId, staffName: staff.name, sortOrder: galleryItems.sortOrder, isActive: galleryItems.isActive })
    .from(galleryItems)
    .leftJoin(services, eq(galleryItems.serviceId, services.id))
    .leftJoin(staff, eq(galleryItems.staffId, staff.id))
    .where(where)
    .orderBy(asc(galleryItems.sortOrder), desc(galleryItems.createdAt))
    .limit(q.limit)
    .offset((q.page - 1) * q.limit)

  return {
    items: rows.map(row => ({ ...row, imageUrl: resolvePublicMediaUrl(row.objectKey, mediaConfig) })),
    total,
    counts: { all: rawCounts?.all ?? 0, active: rawCounts?.active ?? 0, inactive: rawCounts?.inactive ?? 0 },
  }
}

export async function createAdminGalleryItem(db: Db, input: GalleryItemInput) {
  try {
    return await db.transaction(async (tx) => {
      const [{ minOrder = 1 } = {}] = await tx.select({ minOrder: sql<number>`coalesce(min(${galleryItems.sortOrder}), 1)::int` }).from(galleryItems)
      const delta = minOrder <= 1 ? 2 - minOrder : 1
      await tx.update(galleryItems).set({ sortOrder: sql`${galleryItems.sortOrder} + ${delta}` })
      const [created] = await tx
        .insert(galleryItems)
        .values({ objectKey: input.objectKey, caption: input.caption ?? null, serviceId: input.serviceId ?? null, staffId: input.staffId ?? null, sortOrder: 1, isActive: input.isActive })
        .returning()
      return created
    })
  } catch (err) { throwFriendlyDbError(err, 'Foto galeri') }
}

export async function updateAdminGalleryItem(db: Db, id: string, input: GalleryItemInput) {
  try {
    const [updated] = await db
      .update(galleryItems)
      .set({ objectKey: input.objectKey, caption: input.caption ?? null, serviceId: input.serviceId ?? null, staffId: input.staffId ?? null, sortOrder: input.sortOrder, isActive: input.isActive, updatedAt: new Date() })
      .where(eq(galleryItems.id, id))
      .returning()
    if (!updated) throwApiError(404, 'Item galeri tidak ditemukan.')
    return updated
  } catch (err) { throwFriendlyDbError(err, 'Foto galeri') }
}

export async function deleteAdminGalleryItem(db: Db, id: string) {
  try {
    const [deleted] = await db.delete(galleryItems).where(eq(galleryItems.id, id)).returning({ id: galleryItems.id })
    if (!deleted) throwApiError(404, 'Item galeri tidak ditemukan.')
    return deleted
  } catch (err) { throwFriendlyDbError(err, 'Foto galeri') }
}

export async function reorderAdminGallery(db: Db, ids: string[], offset = 0) {
  const now = new Date()
  await db.transaction(async (tx) => {
    for (const [index, id] of ids.entries()) {
      await tx.update(galleryItems).set({ sortOrder: offset + index + 1, updatedAt: now }).where(eq(galleryItems.id, id))
    }
  })
  return { updated: ids.length }
}

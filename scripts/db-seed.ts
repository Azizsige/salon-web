import { randomUUID } from 'node:crypto'
import { hashPassword } from 'better-auth/crypto'
import { count, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { account, user } from '../tiers/basic/server/db/schema/auth.ts'
import { serviceCategories, services } from '../tiers/basic/server/db/schema/services.ts'
import { siteSettings } from '../tiers/basic/server/db/schema/siteSettings.ts'
import { staff } from '../tiers/basic/server/db/schema/staff.ts'
import { testimonials } from '../tiers/basic/server/db/schema/testimonials.ts'
import { SEED_CATEGORIES, SEED_SERVICES } from './seed-catalog.ts'
import { DEFAULT_SITE_SETTINGS, SEED_GALLERY, SEED_STAFF, SEED_TESTIMONIALS } from './seed-content.ts'

const dbUrl = process.env.DATABASE_URL_DIRECT
if (!dbUrl) {
  console.error('DATABASE_URL_DIRECT wajib diisi untuk menjalankan seeder.')
  process.exit(1)
}

const adminEmail = (process.env.SEED_ADMIN_EMAIL || 'admin@salon.local').trim().toLowerCase()
const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'AdminSalon123!'
const adminName = process.env.SEED_ADMIN_NAME || 'Admin Salon'
const client = postgres(dbUrl, { max: 1 })
const db = drizzle(client)

try {
  const [existingAdmin] = await db.select({ id: user.id }).from(user).where(eq(user.email, adminEmail))
  if (!existingAdmin) {
    const userId = randomUUID()
    const passwordHash = await hashPassword(adminPassword)
    await db.transaction(async (tx) => {
      await tx.insert(user).values({ id: userId, name: adminName, email: adminEmail, emailVerified: true })
      await tx.insert(account).values({
        id: randomUUID(),
        accountId: userId,
        providerId: 'credential',
        userId,
        password: passwordHash,
      })
    })
    console.log(`[seed] Akun admin dibuat: ${adminEmail}`)
  }

  await db.insert(siteSettings).values(DEFAULT_SITE_SETTINGS).onConflictDoNothing()
  await db
    .update(siteSettings)
    .set({
      mapsEmbedUrl: DEFAULT_SITE_SETTINGS.mapsEmbedUrl,
      mapsLinkUrl: DEFAULT_SITE_SETTINGS.mapsLinkUrl,
    })
    .where(eq(siteSettings.id, 1))

  await db.insert(serviceCategories).values([...SEED_CATEGORIES]).onConflictDoNothing()
  const categoryBySlug = new Map((await db.select().from(serviceCategories)).map(c => [c.slug, c.id]))

  const [serviceCount] = await db.select({ total: count() }).from(services)
  if ((serviceCount?.total ?? 0) === 0) {
    await db.insert(services).values(
      SEED_SERVICES.map(({ categorySlug, ...item }) => ({ ...item, categoryId: categoryBySlug.get(categorySlug)! })),
    )
  }

  const [staffCount] = await db.select({ total: count() }).from(staff)
  if ((staffCount?.total ?? 0) === 0) {
    await db.insert(staff).values([...SEED_STAFF])
  }

  const seededServices = await db.select({ id: services.id }).from(services)
  const seededStaff = await db.select({ id: staff.id }).from(staff)

  const [{ total: galleryCount = 0 } = {}] = await client<{ total: number }[]>`
    SELECT count(*)::int AS total FROM gallery_items
  `
  if (galleryCount === 0) {
    for (const { serviceIndex, staffIndex, objectKey, caption, sortOrder } of SEED_GALLERY) {
      const serviceId = seededServices[serviceIndex]?.id ?? null
      const staffId = seededStaff[staffIndex]?.id ?? null
      await client`
        INSERT INTO gallery_items (object_key, caption, service_id, staff_id, sort_order)
        VALUES (${objectKey}, ${caption}, ${serviceId}, ${staffId}, ${sortOrder})
      `
    }
  }

  const [testimonialCount] = await db.select({ total: count() }).from(testimonials)
  if ((testimonialCount?.total ?? 0) === 0) {
    await db.insert(testimonials).values([...SEED_TESTIMONIALS])
  }

  console.log('[seed] Data awal salon, layanan, stylist, galeri, dan testimoni siap.')
} finally {
  await client.end()
}

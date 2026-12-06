import { randomUUID } from 'node:crypto'
import { hashPassword } from 'better-auth/crypto'
import { count, eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { account, user } from '../tiers/basic/server/db/schema/auth.ts'
import { serviceCategories, services } from '../tiers/basic/server/db/schema/services.ts'
import { siteSettings } from '../tiers/basic/server/db/schema/siteSettings.ts'
import { staff } from '../tiers/basic/server/db/schema/staff.ts'
import { formatOffsetDateIso, SEED_DEMO_BOOKINGS } from './seed-bookings.ts'
import { SEED_CATEGORIES, SEED_SERVICES } from './seed-catalog.ts'
import { DEFAULT_SITE_SETTINGS, SEED_GALLERY, SEED_STAFF, SEED_TESTIMONIALS } from './seed-content.ts'

const dbUrl = process.env.DATABASE_URL_DIRECT
if (!dbUrl) {
  console.error('DATABASE_URL_DIRECT wajib diisi untuk menjalankan seeder.')
  process.exit(1)
}

const adminEmail = (process.env.SEED_ADMIN_EMAIL || 'admin@salon.local').trim().toLowerCase()
const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'AdminSalon123!'
const adminName = process.env.SEED_ADMIN_NAME || 'Admin Demo Salon'
const client = postgres(dbUrl, { max: 1 })
const db = drizzle(client)

try {
  const [existingAdmin] = await db.select({ id: user.id }).from(user).where(eq(user.email, adminEmail))
  if (!existingAdmin) {
    const userId = randomUUID()
    const passwordHash = await hashPassword(adminPassword)
    await db.transaction(async (tx) => {
      await tx.insert(user).values({ id: userId, name: adminName, email: adminEmail, emailVerified: true })
      await tx.insert(account).values({ id: randomUUID(), accountId: userId, providerId: 'credential', userId, password: passwordHash })
    })
    console.log(`[seed] Akun admin dibuat: ${adminEmail}`)
  }

  await db.insert(siteSettings).values(DEFAULT_SITE_SETTINGS).onConflictDoNothing()
  await db.insert(serviceCategories).values([...SEED_CATEGORIES]).onConflictDoNothing()
  const categoryBySlug = new Map((await db.select().from(serviceCategories)).map(c => [c.slug, c.id]))

  const [serviceCount] = await db.select({ total: count() }).from(services)
  if ((serviceCount?.total ?? 0) === 0) {
    await db.insert(services).values(
      SEED_SERVICES.map(({ categorySlug, ...item }) => ({ ...item, categoryId: categoryBySlug.get(categorySlug)! })),
    )
  }

  const [staffCount] = await db.select({ total: count() }).from(staff)
  if ((staffCount?.total ?? 0) === 0) await db.insert(staff).values([...SEED_STAFF])

  const seededServices = await db.select().from(services)
  const seededStaff = await db.select({ id: staff.id }).from(staff)

  const [{ total: galleryCount = 0 } = {}] = await client<{ total: number }[]>`SELECT count(*)::int AS total FROM gallery_items`
  if (galleryCount === 0) {
    for (const { serviceIndex, staffIndex, objectKey, caption, sortOrder } of SEED_GALLERY) {
      await client`
        INSERT INTO gallery_items (object_key, caption, service_id, staff_id, sort_order)
        VALUES (${objectKey}, ${caption}, ${seededServices[serviceIndex]?.id ?? null}, ${seededStaff[staffIndex]?.id ?? null}, ${sortOrder})
      `
    }
  }

  const [{ total: testimonialCount = 0 } = {}] = await client<{ total: number }[]>`SELECT count(*)::int AS total FROM testimonials`
  if (testimonialCount === 0) {
    for (const t of SEED_TESTIMONIALS) {
      await client`
        INSERT INTO testimonials (customer_name, rating, content, source, is_active, is_featured, sort_order)
        VALUES (${t.customerName}, ${t.rating}, ${t.content}, ${t.source}, ${t.isActive}, ${t.isFeatured}, ${t.sortOrder})
      `
    }
  }

  const [{ total: bookingCount = 0 } = {}] = await client<{ total: number }[]>`SELECT count(*)::int AS total FROM bookings`
  if (bookingCount === 0 && seededServices.length > 0) {
    for (const item of SEED_DEMO_BOOKINGS) {
      const svc = seededServices[item.serviceIndex] ?? seededServices[0]!
      await client`
        INSERT INTO bookings (
          booking_code, service_id, service_name_snapshot, service_price_snapshot, service_duration_snapshot,
          customer_name, customer_whatsapp, requested_date, requested_time, notes, status, cancelled_reason
        ) VALUES (
          ${item.bookingCode}, ${svc.id}, ${svc.name}, ${svc.priceIdr}, ${svc.durationMinutes},
          ${item.customerName}, ${item.customerWhatsapp}, ${formatOffsetDateIso(item.daysOffset)},
          ${item.requestedTime}, ${item.notes}, ${item.status}, ${item.cancelledReason}
        )
      `
    }
  }

  console.log('[seed] Data demo salon, layanan, stylist, galeri, testimoni, dan booking siap.')
} finally {
  await client.end()
}

import { randomUUID } from 'node:crypto'
import { hashPassword } from 'better-auth/crypto'
import { eq } from 'drizzle-orm'
import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import { account, user } from '../tiers/basic/server/db/schema/auth.ts'
import { siteSettings } from '../tiers/basic/server/db/schema/siteSettings.ts'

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
  const [existing] = await db.select({ id: user.id }).from(user).where(eq(user.email, adminEmail))
  if (existing) {
    console.log(`[seed] Akun admin sudah ada: ${adminEmail}`)
  } else {
    const userId = randomUUID()
    const passwordHash = await hashPassword(adminPassword)
    await db.transaction(async (tx) => {
      await tx.insert(user).values({
        id: userId,
        name: adminName,
        email: adminEmail,
        emailVerified: true,
      })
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

  await db
    .insert(siteSettings)
    .values({
      id: 1,
      salonName: 'Kala Hair Studio',
      heroTitle: 'Perawatan rambut tenang untuk rutinitas harian Anda',
      heroSubtitle: 'Potong rambut, pewarnaan, dan perawatan kulit kepala dengan konsultasi personal di Jakarta Selatan.',
      aboutText: 'Kala Hair Studio melayani perawatan rambut untuk wanita dan pria dengan produk teruji serta jadwal yang rapi.',
      address: 'Jl. Kemang Raya No. 18, Jakarta Selatan',
      phone: '021-7190018',
      whatsappNumber: '6281234567890',
      instagramUrl: 'https://instagram.com/kalahairstudio',
      openingHoursText: 'Selasa - Minggu, 09.00 - 20.00 WIB (Senin tutup)',
      timezone: 'Asia/Jakarta',
    })
    .onConflictDoNothing()

  console.log('[seed] Data awal site_settings siap.')
} finally {
  await client.end()
}

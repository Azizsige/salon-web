import { existsSync } from 'node:fs'
import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'

const url = process.env.DATABASE_URL_DIRECT
if (!url) {
  console.error('DATABASE_URL_DIRECT wajib diisi untuk menjalankan migrasi.')
  process.exit(1)
}

const pkg = process.env.SALON_PACKAGE === 'standard' ? 'standard' : 'basic'
const client = postgres(url, { max: 1 })
const db = drizzle(client)

try {
  console.log('[migrate] Menjalankan migrasi tier basic...')
  await migrate(db, {
    migrationsFolder: 'tiers/basic/server/db/migrations',
    migrationsTable: '__drizzle_migrations_basic',
  })

  if (pkg === 'standard') {
    const standardDir = 'tiers/standard/server/db/migrations'
    if (!existsSync(standardDir)) {
      throw new Error(`Folder migrasi Standard tidak ditemukan: ${standardDir}`)
    }
    console.log('[migrate] Menjalankan migrasi tier standard...')
    await migrate(db, {
      migrationsFolder: standardDir,
      migrationsTable: '__drizzle_migrations_standard',
    })
  }

  console.log(`[migrate] Selesai untuk paket "${pkg}".`)
} finally {
  await client.end()
}

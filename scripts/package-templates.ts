export const BASIC_NUXT_CONFIG = `import salon from './salon.config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  extends: ['./tiers/basic'],
  ssr: true,
  routeRules: {
    '/admin/**': { ssr: false, robots: false },
  },
  typescript: {
    strict: true,
  },
  appConfig: {
    salonBrand: salon.brand,
    lockedFeatures: salon.lockedFeatures,
    ui: {
      colors: {
        primary: salon.brand.primaryColor,
      },
    },
  },
  runtimeConfig: {
    databaseUrl: '', // NUXT_DATABASE_URL
    betterAuthSecret: process.env.BETTER_AUTH_SECRET ?? '',
    betterAuthUrl: process.env.BETTER_AUTH_URL ?? '',
    turnstileSecretKey: '', // NUXT_TURNSTILE_SECRET_KEY (opsional)
    storageProvider: 'imagekit', // NUXT_STORAGE_PROVIDER: imagekit | r2
    imagekit: {
      publicKey: '',
      privateKey: '',
      urlEndpoint: '',
    },
    r2: {
      accountId: '',
      accessKeyId: '',
      secretAccessKey: '',
      bucket: '',
      publicUrl: '',
    },
    public: {
      siteUrl: 'http://localhost:3000', // NUXT_PUBLIC_SITE_URL
      turnstileSiteKey: '', // NUXT_PUBLIC_TURNSTILE_SITE_KEY (opsional)
    },
  },
})
`

export const BASIC_SALON_CONFIG = `export type SalonPackage = 'basic'

export interface LockedFeature {
  key: string
  title: string
}

const standardFeatures: LockedFeature[] = [
  { key: 'businessHours', title: 'Jam operasional dan hari libur' },
  { key: 'slots', title: 'Cek slot kosong otomatis' },
  { key: 'staffSchedule', title: 'Booking per stylist dan jadwal stylist' },
  { key: 'dashboard', title: 'Dashboard ringkas' },
]

export default {
  package: 'basic' as SalonPackage,
  brand: {
    logo: '/logo.svg',
    primaryColor: 'pink',
  },
  lockedFeatures: standardFeatures,
}
`

export const BASIC_DRIZZLE_CONFIG = `import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql',
  schema: './tiers/basic/server/db/schema/index.ts',
  out: './tiers/basic/server/db/migrations',
  dbCredentials: {
    url: process.env.DATABASE_URL_DIRECT ?? '',
  },
})
`

export const BASIC_MIGRATE_SCRIPT = `import { drizzle } from 'drizzle-orm/postgres-js'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import postgres from 'postgres'

const url = process.env.DATABASE_URL_DIRECT
if (!url) {
  console.error('DATABASE_URL_DIRECT wajib diisi untuk menjalankan migrasi.')
  process.exit(1)
}

const client = postgres(url, { max: 1 })
const db = drizzle(client)

try {
  console.log('[migrate] Menjalankan migrasi paket Basic...')
  await migrate(db, {
    migrationsFolder: 'tiers/basic/server/db/migrations',
    migrationsTable: '__drizzle_migrations_basic',
  })
  console.log('[migrate] Selesai.')
} finally {
  await client.end()
}
`

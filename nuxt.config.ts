import salon from './salon.config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  extends: salon.package === 'standard'
    ? ['./tiers/standard', './tiers/basic']
    : ['./tiers/basic'],
  ssr: true,
  routeRules: {
    '/admin/**': { ssr: false, robots: false },
  },
  typescript: {
    strict: true,
    tsConfig: {
      exclude: ['../dist-packages'],
    },
  },
  appConfig: {
    salonBrand: salon.brand,
    ...(salon.lockedFeatures.length ? { lockedFeatures: salon.lockedFeatures } : {}),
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

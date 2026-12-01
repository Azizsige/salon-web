import salon from './salon.config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  extends: salon.package === 'standard'
    ? ['./tiers/standard', './tiers/basic']
    : ['./tiers/basic'],
  ssr: true,
  routeRules: {
    '/admin/**': { ssr: false },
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
    r2: {
      accountId: '',
      accessKeyId: '',
      secretAccessKey: '',
      bucket: '',
      publicUrl: '',
    },
    public: {
      siteUrl: 'http://localhost:3000', // NUXT_PUBLIC_SITE_URL
    },
  },
})

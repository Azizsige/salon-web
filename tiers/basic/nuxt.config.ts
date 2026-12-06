import { fileURLToPath } from 'node:url'
import { defineNuxtConfig } from 'nuxt/config'

const resolveLayerPath = (relativePath: string) =>
  fileURLToPath(new URL(relativePath, import.meta.url))

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxtjs/seo',
    '@nuxt/scripts',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    '@nuxt/eslint',
  ],
  ui: {
    colorMode: false,
  },
  fonts: {
    families: [
      { name: 'Cormorant Garamond', provider: 'google', weights: [400, 500, 600, 700] },
      { name: 'Plus Jakarta Sans', provider: 'google', weights: [400, 500, 600, 700] },
    ],
  },
  site: {
    ...(process.env.NUXT_PUBLIC_SITE_URL && !process.env.NUXT_PUBLIC_SITE_URL.includes('localhost')
      ? { url: process.env.NUXT_PUBLIC_SITE_URL }
      : {}),
    name: 'Kala Hair Studio',
    defaultLocale: 'id',
  },
  robots: {
    disallow: ['/admin', '/admin/**', '/api/**'],
  },
  sitemap: {
    exclude: ['/admin', '/admin/**'],
  },
  ogImage: {
    enabled: false,
  },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Kala Hair Studio',
    },
  },
  css: [resolveLayerPath('./app/assets/css/main.css')],
  components: [
    { path: resolveLayerPath('./app/components') },
    {
      path: resolveLayerPath('./app/features'),
      pattern: '**/components/**/*.vue',
      pathPrefix: false,
    },
  ],
})

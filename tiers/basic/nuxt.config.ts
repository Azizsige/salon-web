import { fileURLToPath } from 'node:url'
import { defineNuxtConfig } from 'nuxt/config'

const resolveLayerPath = (relativePath: string) =>
  fileURLToPath(new URL(relativePath, import.meta.url))

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],
  ui: {
    colorMode: false,
  },
  app: {
    head: {
      htmlAttrs: { lang: 'id' },
      title: 'Web Salon',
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

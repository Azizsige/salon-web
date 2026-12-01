import { fileURLToPath } from 'node:url'

const resolveLayerPath = (relativePath: string) =>
  fileURLToPath(new URL(relativePath, import.meta.url))

export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],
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

import { fileURLToPath } from 'node:url'
import { defineNuxtConfig } from 'nuxt/config'

const resolveLayerPath = (relativePath: string) =>
  fileURLToPath(new URL(relativePath, import.meta.url))

export default defineNuxtConfig({
  components: [
    {
      path: resolveLayerPath('./app/features'),
      pattern: '**/components/**/*.vue',
      pathPrefix: false,
    },
  ],
})

import { fileURLToPath } from 'node:url'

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

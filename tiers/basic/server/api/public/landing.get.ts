import { useDb } from '../../db'
import { getPublicLandingData } from '../../services/publicLanding'

export default defineEventHandler(async () => {
  const config = useRuntimeConfig()
  return await getPublicLandingData(useDb(), {
    storageProvider: config.storageProvider,
    imagekit: config.imagekit,
    r2: config.r2,
  })
})

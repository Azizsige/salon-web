import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'

let cachedClient: ReturnType<typeof postgres> | null = null
let cachedUrl = ''

export function useDb() {
  const { databaseUrl } = useRuntimeConfig()
  if (!databaseUrl) {
    throw createError({
      statusCode: 500,
      statusMessage: 'NUXT_DATABASE_URL belum diatur.',
    })
  }

  if (!cachedClient || cachedUrl !== databaseUrl) {
    cachedClient = postgres(databaseUrl, { prepare: false })
    cachedUrl = databaseUrl
  }

  return drizzle(cachedClient, { schema })
}

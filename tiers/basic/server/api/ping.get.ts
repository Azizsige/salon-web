import { sql } from 'drizzle-orm'
import { useDb } from '../db'

export default defineEventHandler(async () => {
  const { databaseUrl } = useRuntimeConfig()
  if (!databaseUrl) {
    return {
      ok: false,
      configured: false,
      message: 'NUXT_DATABASE_URL belum diatur di environment.',
    }
  }

  const db = useDb()
  const rows = await db.execute(sql`SELECT 1 AS ok, now() AS server_time`)
  const row = rows[0] as { ok: number, server_time: string } | undefined

  return {
    ok: row?.ok === 1,
    configured: true,
    serverTime: row?.server_time ?? null,
  }
})

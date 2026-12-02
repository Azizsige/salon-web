import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { useDb } from '../db'
import { account, session, user, verification } from '../db/schema'

type AuthInstance = ReturnType<typeof createAuthInstance>

let cachedAuth: AuthInstance | null = null
let cachedKey = ''

function createAuthInstance(secret: string, baseURL: string) {
  return betterAuth({
    secret,
    baseURL,
    basePath: '/api/auth',
    trustedOrigins: [baseURL],
    database: drizzleAdapter(useDb(), {
      provider: 'pg',
      schema: { user, session, account, verification },
    }),
    emailAndPassword: {
      enabled: true,
      disableSignUp: true,
    },
    rateLimit: {
      enabled: true,
      window: 60,
      max: 30,
      customRules: {
        '/sign-in/email': { window: 60, max: 10 },
      },
    },
  })
}

export function useAuth() {
  const config = useRuntimeConfig()
  const secret = config.betterAuthSecret || process.env.BETTER_AUTH_SECRET || ''
  if (!secret || secret.length < 32) {
    throw createError({
      statusCode: 500,
      statusMessage: 'BETTER_AUTH_SECRET wajib diisi minimal 32 karakter.',
    })
  }

  const baseURL = config.betterAuthUrl || process.env.BETTER_AUTH_URL || config.public.siteUrl
  const key = `${secret.slice(0, 8)}:${baseURL}`
  if (!cachedAuth || cachedKey !== key) {
    cachedAuth = createAuthInstance(secret, baseURL)
    cachedKey = key
  }

  return cachedAuth
}

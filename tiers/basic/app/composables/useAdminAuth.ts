import { createAuthClient } from 'better-auth/vue'

export interface AdminUserSummary {
  id: string
  name: string
  email: string
}

let cachedClient: ReturnType<typeof createAuthClient> | null = null

function getAuthClient() {
  if (!cachedClient) {
    cachedClient = createAuthClient()
  }
  return cachedClient
}

export function useAdminAuth() {
  const adminUser = useState<AdminUserSummary | null>('admin-auth-user', () => null)
  const isChecking = useState<boolean>('admin-auth-checking', () => false)

  async function fetchSession(force = false): Promise<AdminUserSummary | null> {
    if (!force && adminUser.value) {
      return adminUser.value
    }

    isChecking.value = true
    try {
      const result = await getAuthClient().getSession()
      const user = result.data?.user
      adminUser.value = user
        ? { id: user.id, name: user.name, email: user.email }
        : null
      return adminUser.value
    } catch {
      adminUser.value = null
      return null
    } finally {
      isChecking.value = false
    }
  }

  async function signIn(email: string, password: string): Promise<{ error: string | null }> {
    const result = await getAuthClient().signIn.email({ email, password })
    if (result.error) {
      return {
        error: result.error.status === 429
          ? 'Terlalu banyak percobaan masuk. Coba lagi dalam satu menit.'
          : 'Email atau kata sandi tidak cocok.',
      }
    }

    await fetchSession(true)
    return { error: null }
  }

  async function signOut(): Promise<void> {
    await getAuthClient().signOut()
    adminUser.value = null
  }

  return {
    adminUser,
    isChecking,
    fetchSession,
    signIn,
    signOut,
  }
}

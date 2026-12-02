export interface AdminSessionResult {
  user: {
    id: string
    name: string
    email: string
  }
  session: {
    id: string
    expiresAt: Date
  }
}

export type SessionResolver = (headers: Headers) => Promise<AdminSessionResult | null>

export interface AdminGuardTarget {
  pathname: string
  headers: Headers
  context: Record<string, unknown>
}

export class AdminAuthError extends Error {
  statusCode: number
  statusMessage: string

  constructor(statusCode: number, statusMessage: string) {
    super(statusMessage)
    this.statusCode = statusCode
    this.statusMessage = statusMessage
  }
}

export function isAdminApiPath(pathname: string): boolean {
  return pathname === '/api/admin' || pathname.startsWith('/api/admin/')
}

export async function enforceAdminApiAuth(
  target: AdminGuardTarget,
  resolveSession: SessionResolver,
): Promise<void> {
  if (!isAdminApiPath(target.pathname)) {
    return
  }

  const result = await resolveSession(target.headers)
  if (!result?.user) {
    throw new AdminAuthError(401, 'Sesi admin diperlukan.')
  }

  target.context.adminUser = result.user
  target.context.adminSession = result.session
}

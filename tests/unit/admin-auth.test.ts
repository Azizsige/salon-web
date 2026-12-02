import { describe, expect, it, vi } from 'vitest'
import {
  enforceAdminApiAuth,
  isAdminApiPath,
  type AdminGuardTarget,
  type AdminSessionResult,
} from '../../tiers/basic/server/utils/adminGuard'

function makeTarget(pathname: string): AdminGuardTarget {
  return {
    pathname,
    headers: new Headers(),
    context: {},
  }
}

describe('admin API auth middleware', () => {
  it('matches /api/admin and nested /api/admin/** paths only', () => {
    expect(isAdminApiPath('/api/admin')).toBe(true)
    expect(isAdminApiPath('/api/admin/me')).toBe(true)
    expect(isAdminApiPath('/api/admin/storage/presign')).toBe(true)
    expect(isAdminApiPath('/api/public/spike')).toBe(false)
    expect(isAdminApiPath('/api/auth/sign-in/email')).toBe(false)
    expect(isAdminApiPath('/api/ping')).toBe(false)
  })

  it('rejects /api/admin/** request without session with 401', async () => {
    const target = makeTarget('/api/admin/me')
    const resolveSession = vi.fn(async () => null)

    await expect(enforceAdminApiAuth(target, resolveSession)).rejects.toMatchObject({
      statusCode: 401,
    })
    expect(resolveSession).toHaveBeenCalledTimes(1)
  })

  it('rejects /api/admin/storage/presign without session with 401', async () => {
    const target = makeTarget('/api/admin/storage/presign')
    const resolveSession = vi.fn(async () => null)

    await expect(enforceAdminApiAuth(target, resolveSession)).rejects.toMatchObject({
      statusCode: 401,
    })
  })

  it('allows non-admin endpoints without calling session resolver', async () => {
    const target = makeTarget('/api/ping')
    const resolveSession = vi.fn(async () => null)

    await expect(enforceAdminApiAuth(target, resolveSession)).resolves.toBeUndefined()
    expect(resolveSession).not.toHaveBeenCalled()
  })

  it('attaches adminUser and adminSession when session is valid', async () => {
    const target = makeTarget('/api/admin/me')
    const validSession: AdminSessionResult = {
      user: { id: 'usr-1', name: 'Admin Salon', email: 'admin@salon.local' },
      session: { id: 'ses-1', expiresAt: new Date(Date.now() + 60_000) },
    }
    const resolveSession = vi.fn(async () => validSession)

    await expect(enforceAdminApiAuth(target, resolveSession)).resolves.toBeUndefined()
    expect(target.context.adminUser).toEqual(validSession.user)
    expect(target.context.adminSession).toEqual(validSession.session)
  })
})

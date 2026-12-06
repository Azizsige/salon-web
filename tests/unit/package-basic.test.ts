import { describe, expect, it } from 'vitest'
import { shouldIncludeInPackage } from '../../scripts/build-package'

describe('Basic package builder exclusions', () => {
  it('excludes tiers/standard, antislop rules, local env, and dev pages from Basic output', () => {
    const excluded = [
      'tiers/standard',
      'tiers/standard/nuxt.config.ts',
      'tiers/standard/server/utils/bookingService.ts',
      '.agents',
      '.agents/skills/antislop/SKILL.md',
      'AGENTS.md',
      'DESIGN.md',
      '.env',
      '.env.local',
      'scripts/build-package.ts',
      'scripts/package-templates.ts',
      'tiers/basic/app/pages/admin/storage-test.vue',
      'dist-packages/basic/nuxt.config.ts',
    ]

    for (const rel of excluded) {
      expect(shouldIncludeInPackage(rel, 'basic')).toBe(false)
    }
  })

  it('includes Basic source files, shared schemas, migrations, tests, and .env.example', () => {
    const included = [
      'tiers/basic/nuxt.config.ts',
      'tiers/basic/server/utils/bookingService.ts',
      'tiers/basic/server/db/migrations/0000_init_basic_spike.sql',
      'shared/schemas/booking.ts',
      '.env.example',
      'README.md',
      'eslint.config.mjs',
      'tests/unit/booking.test.ts',
      'tests/e2e/booking-and-admin.spec.ts',
    ]

    for (const rel of included) {
      expect(shouldIncludeInPackage(rel, 'basic')).toBe(true)
    }
  })
})

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import {
  BASIC_DRIZZLE_CONFIG,
  BASIC_MIGRATE_SCRIPT,
  BASIC_NUXT_CONFIG,
  BASIC_SALON_CONFIG,
} from './package-templates.ts'

export type PackageVariant = 'basic' | 'standard'

const ALWAYS_EXCLUDED_TOP = new Set([
  '.git',
  '.nuxt',
  '.output',
  '.cache',
  '.data',
  '.agents',
  '.github',
  'AGENTS.md',
  'DESIGN.md',
  'node_modules',
  'dist',
  'dist-packages',
  'playwright-report',
  'test-results',
])

const EXCLUDED_REL_PATHS = new Set([
  'scripts/build-package.ts',
  'scripts/package-templates.ts',
  'tests/unit/package-basic.test.ts',
  'tiers/basic/app/pages/admin/storage-test.vue',
])

export function shouldIncludeInPackage(relPath: string, variant: PackageVariant): boolean {
  const norm = relPath.replace(/\\/g, '/')
  if (!norm || norm === '.') return true

  const segments = norm.split('/')
  const top = segments[0]!
  if (ALWAYS_EXCLUDED_TOP.has(top)) return false
  if (top === '.env' || (top.startsWith('.env.') && top !== '.env.example')) return false
  if (EXCLUDED_REL_PATHS.has(norm)) return false

  if (variant === 'basic') {
    if (norm === 'tiers/standard' || norm.startsWith('tiers/standard/')) return false
    if (norm.includes('.standard.')) return false
  }

  return true
}

export function buildPackageOutput(variant: PackageVariant, rootDir = process.cwd()): string {
  const outDir = resolve(rootDir, 'dist-packages', variant)
  rmSync(outDir, { recursive: true, force: true })
  mkdirSync(outDir, { recursive: true })

  for (const entry of readdirSync(rootDir)) {
    if (!shouldIncludeInPackage(entry, variant)) continue
    const srcPath = join(rootDir, entry)
    const destPath = join(outDir, entry)
    cpSync(srcPath, destPath, {
      recursive: true,
      filter: (src) => shouldIncludeInPackage(relative(rootDir, src), variant),
    })
  }

  if (variant === 'basic') {
    writeFileSync(join(outDir, 'nuxt.config.ts'), BASIC_NUXT_CONFIG, 'utf8')
    writeFileSync(join(outDir, 'salon.config.ts'), BASIC_SALON_CONFIG, 'utf8')
    writeFileSync(join(outDir, 'drizzle.config.ts'), BASIC_DRIZZLE_CONFIG, 'utf8')
    writeFileSync(join(outDir, 'scripts/db-migrate.ts'), BASIC_MIGRATE_SCRIPT, 'utf8')

    const pkgPath = join(outDir, 'package.json')
    const pkgJson = JSON.parse(readFileSync(pkgPath, 'utf8'))
    delete pkgJson.scripts?.['package:basic']
    delete pkgJson.scripts?.['package:standard']
    writeFileSync(pkgPath, `${JSON.stringify(pkgJson, null, 2)}\n`, 'utf8')

    if (existsSync(join(outDir, 'tiers/standard')) || existsSync(join(outDir, '.agents'))) {
      throw new Error('Output Basic gagal verifikasi: direktori terlarang masih ditemukan.')
    }
  }

  return outDir
}

const isCli = process.argv[1] && resolve(process.argv[1]).endsWith('build-package.ts')
if (isCli) {
  const arg = (process.argv[2] ?? 'basic') as PackageVariant
  if (arg !== 'basic' && arg !== 'standard') {
    console.error(`Varian tidak valid: "${arg}". Gunakan "basic" atau "standard".`)
    process.exit(1)
  }
  const target = buildPackageOutput(arg)
  console.log(`[package] Output "${arg}" berhasil dibuat di: ${target}`)
}

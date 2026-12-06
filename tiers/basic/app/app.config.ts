import type { LockedFeature } from '../../../salon.config'
import type { AdminNavEntry } from '../../../shared/types/admin'

export interface SalonBrandConfig {
  logo: string
  primaryColor: string
}

export default defineAppConfig({
  salonTier: 'basic',
  salonBrand: {
    logo: '/logo.svg',
    primaryColor: 'pink',
  } as SalonBrandConfig,
  lockedFeatures: [] as LockedFeature[],
  adminStandardNav: [] as AdminNavEntry[],
  ui: {
    button: {
      slots: {
        base: 'justify-center',
      },
    },
  },
})

import type { LockedFeature } from '../../../salon.config'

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
})

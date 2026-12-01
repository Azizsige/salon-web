export type SalonPackage = 'basic' | 'standard'

export interface LockedFeature {
  key: string
  title: string
}

const rawPkg = process.env.SALON_PACKAGE ?? 'basic'
if (rawPkg !== 'basic' && rawPkg !== 'standard') {
  throw new Error(`SALON_PACKAGE tidak valid: "${rawPkg}". Gunakan "basic" atau "standard".`)
}

const pkg: SalonPackage = rawPkg

const standardFeatures: LockedFeature[] = [
  { key: 'businessHours', title: 'Jam operasional dan hari libur' },
  { key: 'slots', title: 'Cek slot kosong otomatis' },
  { key: 'staffSchedule', title: 'Booking per stylist dan jadwal stylist' },
  { key: 'dashboard', title: 'Dashboard ringkas' },
]

export default {
  package: pkg,
  brand: {
    logo: '/logo.svg',
    primaryColor: 'pink',
  },
  lockedFeatures: (pkg === 'basic' ? standardFeatures : []) as LockedFeature[],
}

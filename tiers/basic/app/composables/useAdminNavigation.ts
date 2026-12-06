import type { AdminNavEntry } from '../../../../shared/types/admin'

export interface AdminNavGroup {
  id: string
  label: string
  items: AdminNavEntry[]
}

export function useAdminNavigation() {
  const appConfig = useAppConfig()
  const route = useRoute()

  const groups = computed<AdminNavGroup[]>(() => {
    const isStandard = appConfig.salonTier === 'standard'
    const lockedKeys = new Set((appConfig.lockedFeatures ?? []).map(f => f.key))
    const standardByKey = new Map(((appConfig.adminStandardNav ?? []) as AdminNavEntry[]).map(e => [e.key, e]))

    const standardOrLocked = (key: string, label: string, icon: string): AdminNavEntry | null => {
      const unlocked = standardByKey.get(key)
      if (unlocked) return unlocked
      if (!lockedKeys.has(key)) return null
      return { key, label, to: `/admin/upgrade?feature=${encodeURIComponent(key)}`, icon, badge: 'Standard', locked: true }
    }

    const managementItems: AdminNavEntry[] = [
      { key: 'services', label: 'Layanan & Kategori', to: '/admin/services', icon: 'i-lucide-scissors' },
      { key: 'staff', label: 'Stylist', to: '/admin/staff', icon: 'i-lucide-users' },
    ]
    const hoursEntry = standardOrLocked('businessHours', 'Jam Operasional', 'i-lucide-clock-3')
    const scheduleEntry = standardOrLocked('staffSchedule', 'Jadwal Stylist', 'i-lucide-calendar-clock')
    if (hoursEntry) managementItems.push(hoursEntry)
    if (scheduleEntry) managementItems.push(scheduleEntry)

    const settingsItems: AdminNavEntry[] = []
    const slotsEntry = standardOrLocked('slots', 'Slot Booking', 'i-lucide-calendar-range')
    if (slotsEntry) settingsItems.push(slotsEntry)
    settingsItems.push({ key: 'settings', label: 'Pengaturan Situs', to: '/admin/settings', icon: 'i-lucide-settings' })

    return [
      {
        id: 'operational',
        label: 'OPERASIONAL',
        items: [{ key: 'bookings', label: isStandard ? 'Dashboard' : 'Daftar Booking', to: '/admin', icon: 'i-lucide-calendar-days' }],
      },
      { id: 'management', label: 'MANAJEMEN SALON', items: managementItems },
      {
        id: 'content',
        label: 'KONTEN SALON',
        items: [
          { key: 'gallery', label: 'Galeri', to: '/admin/gallery', icon: 'i-lucide-images' },
          { key: 'testimonials', label: 'Testimoni', to: '/admin/testimonials', icon: 'i-lucide-message-square' },
        ],
      },
      { id: 'settings', label: 'PENGATURAN', items: settingsItems },
    ]
  })

  function isEntryActive(entry: AdminNavEntry): boolean {
    if (entry.locked) return route.path === '/admin/upgrade' && route.query.feature === entry.key
    if (entry.to === '/admin') return route.path === '/admin'
    return route.path === entry.to || route.path.startsWith(`${entry.to}/`)
  }

  return { groups, isEntryActive }
}

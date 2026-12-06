import { OverlayScrollbars, type OverlayScrollbars as OsInstance } from 'overlayscrollbars'

export const SALON_SCROLLBAR_OPTIONS = {
  overflow: { x: 'hidden' as const, y: 'scroll' as const },
  scrollbars: {
    theme: 'os-theme-salon',
    autoHide: 'leave' as const,
    autoHideDelay: 350,
    clickScroll: true,
  },
}

export function useAdminOverlayScrollbars(rootRef: Readonly<Ref<HTMLElement | null>>) {
  const route = useRoute()
  const instances = new Map<HTMLElement, OsInstance>()

  function syncScrollbars() {
    if (!import.meta.client || !rootRef.value) return
    const targets = new Set(Array.from(rootRef.value.querySelectorAll<HTMLElement>('[data-slot="body"]')))

    for (const [el, inst] of instances.entries()) {
      if (!targets.has(el) || !el.isConnected) {
        inst.destroy()
        instances.delete(el)
      }
    }

    for (const el of targets) {
      if (instances.has(el) || el.closest('[data-overlayscrollbars]')) continue
      instances.set(el, OverlayScrollbars(el, SALON_SCROLLBAR_OPTIONS))
    }
  }

  onMounted(() => nextTick(syncScrollbars))
  watch(() => route.fullPath, () => nextTick(() => setTimeout(syncScrollbars, 50)))

  onBeforeUnmount(() => {
    for (const inst of instances.values()) inst.destroy()
    instances.clear()
  })
}

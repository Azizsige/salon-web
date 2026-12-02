import type { Ref } from 'vue'

export function useScrollReveal(target: Ref<HTMLElement | null>) {
  const revealed = ref(false)
  const armed = ref(false)

  onMounted(() => {
    const el = target.value
    if (!el || typeof IntersectionObserver === 'undefined') {
      revealed.value = true
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealed.value = true
      return
    }

    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.92) {
      revealed.value = true
      return
    }

    armed.value = true
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          revealed.value = true
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    )
    observer.observe(el)
    onBeforeUnmount(() => observer.disconnect())
  })

  return computed(() => ({
    'reveal-ready': armed.value && !revealed.value,
    'reveal-visible': armed.value && revealed.value,
  }))
}

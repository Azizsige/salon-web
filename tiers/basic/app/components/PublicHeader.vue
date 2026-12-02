<script setup lang="ts">
import type { PublicSiteSettings } from '../../../../shared/types/publicLanding'

const props = defineProps<{ settings: PublicSiteSettings | null }>()

const appConfig = useAppConfig()
const mobileOpen = ref(false)
const menuBtnRef = ref<HTMLButtonElement | null>(null)

const navItems = [
  { label: 'Layanan', href: '#layanan' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Stylist', href: '#stylist' },
  { label: 'Lokasi', href: '#lokasi' },
]

const salonName = computed(() => props.settings?.salonName || 'Web Salon')
const logoSrc = computed(() => appConfig.salonBrand?.logo || '/logo.svg')
const waUrl = computed(() =>
  props.settings?.whatsappNumber
    ? buildWhatsAppUrl(props.settings.whatsappNumber, `Halo ${salonName.value}, saya ingin menanyakan jadwal perawatan.`)
    : '',
)

function closeMenu(returnFocus = false) {
  mobileOpen.value = false
  if (returnFocus) nextTick(() => menuBtnRef.value?.focus())
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && mobileOpen.value) closeMenu(true)
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[#E5DDD2] bg-[#FAF7F2]/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-10">
      <NuxtLink to="/" class="inline-flex min-h-11 items-center gap-3 text-[#171412]">
        <img :src="logoSrc" :alt="salonName" width="36" height="36" class="h-9 w-9 shrink-0 object-contain">
        <span class="font-serif text-2xl font-semibold tracking-tight">{{ salonName }}</span>
      </NuxtLink>

      <nav aria-label="Navigasi utama" class="hidden items-center gap-1 md:flex">
        <a
          v-for="item in navItems"
          :key="item.href"
          :href="item.href"
          class="inline-flex min-h-11 items-center px-4 text-sm font-medium text-[#44403C] underline-offset-8 transition-colors hover:text-[#171412] hover:underline hover:decoration-primary-700"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="flex items-center gap-2">
        <a
          v-if="waUrl"
          :href="waUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden min-h-11 items-center rounded-sm bg-[#171412] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-primary-700 active:bg-primary-800 sm:inline-flex"
        >
          Reservasi
        </a>
        <button
          ref="menuBtnRef"
          type="button"
          class="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-sm border border-[#57534E] px-3 text-sm font-medium text-[#171412] transition-colors hover:bg-white md:hidden"
          :aria-expanded="mobileOpen"
          aria-controls="public-mobile-nav"
          @click="mobileOpen = !mobileOpen"
        >
          <svg v-if="mobileOpen" viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
          <svg v-else viewBox="0 0 24 24" class="h-5 w-5" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          <span>{{ mobileOpen ? 'Tutup' : 'Menu' }}</span>
        </button>
      </div>
    </div>

    <PublicMobileNav :open="mobileOpen" :items="navItems" :wa-url="waUrl" @close="closeMenu(false)" />
  </header>
</template>

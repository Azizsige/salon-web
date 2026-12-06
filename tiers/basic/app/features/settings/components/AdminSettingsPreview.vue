<script setup lang="ts">
import { extractIgSlug, normalizeLocalWa, type SettingsFormState, type SettingsTabKey } from '../utils/settingsForm'

const props = defineProps<{
  state: SettingsFormState
  activeTab: SettingsTabKey
  siteHost: string
}>()

const device = ref<'desktop' | 'mobile'>('desktop')
const scrollAreaRef = ref<{ scrollToY: (top: number) => void } | null>(null)
const heroRef = ref<HTMLElement | null>(null)
const locRef = ref<HTMLElement | null>(null)
const contactRef = ref<HTMLElement | null>(null)

const cleanWa = computed(() => normalizeLocalWa(props.state.whatsappLocal))
const cleanIg = computed(() => extractIgSlug(props.state.instagramHandle))
const monogram = computed(() => (props.state.salonName.trim()[0] || 'K').toUpperCase())
const highlighted = computed(() => {
  if (props.activeTab === 'umum') return 'hero'
  if (props.activeTab === 'lokasi') return 'loc'
  if (props.activeTab === 'kontak') return 'contact'
  return null
})

watch(highlighted, (section) => {
  const target = section === 'hero' ? heroRef.value : section === 'loc' ? locRef.value : section === 'contact' ? contactRef.value : null
  if (target) scrollAreaRef.value?.scrollToY(Math.max(0, target.offsetTop - 64))
})

const hlClass = (key: 'hero' | 'loc' | 'contact') =>
  highlighted.value === key ? 'rounded-xl bg-[#FDF2F8] p-2.5 -m-2.5 ring-2 ring-[#F9A8D4] transition-all' : 'rounded-xl p-2.5 -m-2.5 transition-all'
</script>

<template>
  <aside class="w-full min-w-0 xl:sticky xl:top-6">
    <div class="mb-3 flex items-center justify-between gap-2">
      <h2 class="text-sm font-semibold text-[#1C1917]">Pratinjau halaman</h2>
      <div class="inline-flex rounded-xl border border-[#E7E2D9] bg-white p-0.5">
        <button type="button" :aria-pressed="device === 'desktop'" class="min-h-8 rounded-lg px-3 text-xs font-semibold transition-colors" :class="device === 'desktop' ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'" @click="device = 'desktop'">Desktop</button>
        <button type="button" :aria-pressed="device === 'mobile'" class="min-h-8 rounded-lg px-3 text-xs font-semibold transition-colors" :class="device === 'mobile' ? 'bg-[#1C1917] text-white' : 'text-[#57534E] hover:text-[#1C1917]'" @click="device = 'mobile'">Mobile</button>
      </div>
    </div>

    <div class="mx-auto overflow-hidden rounded-2xl border border-[#E7E2D9] bg-white transition-[width] duration-200" :class="device === 'mobile' ? 'w-[280px]' : 'w-full'">
      <div class="flex items-center gap-1.5 border-b border-[#F0EBE3] bg-[#FAF8F4] px-3 py-2">
        <span class="h-2 w-2 rounded-full bg-[#D6CFC3]" aria-hidden="true" />
        <span class="h-2 w-2 rounded-full bg-[#D6CFC3]" aria-hidden="true" />
        <span class="h-2 w-2 rounded-full bg-[#D6CFC3]" aria-hidden="true" />
        <span class="ml-2 truncate text-xs text-[#57534E]">{{ siteHost }}</span>
      </div>

      <AdminScrollArea ref="scrollAreaRef" class="max-h-[calc(100vh-220px)]">
        <div class="space-y-6 p-5">
          <div class="flex items-center justify-between gap-2">
            <div class="flex min-w-0 items-center gap-2">
              <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-[#E7E2D9] font-serif text-xs font-bold text-[#1C1917]">{{ monogram }}</span>
              <strong class="truncate text-sm text-[#1C1917]">{{ state.salonName || 'Nama salon' }}</strong>
            </div>
            <span class="shrink-0 text-[11px] text-[#57534E]">Layanan · Galeri · Kontak</span>
          </div>

          <div ref="heroRef" :class="hlClass('hero')">
            <h3 class="text-lg leading-snug font-bold text-[#1C1917]">{{ state.heroTitle || 'Judul utama halaman' }}</h3>
            <p class="mt-2 text-xs leading-relaxed text-[#57534E]">{{ state.heroSubtitle }}</p>
            <span class="mt-3 inline-block rounded-lg bg-[#BE185D] px-3 py-1.5 text-xs font-semibold text-white">Booking via WhatsApp</span>
            <p class="mt-3 text-xs leading-relaxed text-[#57534E]">{{ state.aboutText }}</p>
          </div>

          <div ref="locRef" :class="hlClass('loc')">
            <p class="text-sm font-bold text-[#1C1917]">Lokasi &amp; jam buka</p>
            <p class="mt-1.5 text-xs text-[#57534E]">{{ state.address || 'Alamat belum diisi' }}</p>
            <p v-if="state.openingHoursText" class="mt-1 text-xs font-semibold text-[#1C1917]">{{ state.openingHoursText }}</p>
            <span v-if="state.mapsLinkUrl" class="mt-2 inline-block rounded-lg border border-[#E7E2D9] bg-white px-3 py-1.5 text-xs font-semibold text-[#1C1917]">Petunjuk arah ↗</span>
          </div>

          <div ref="contactRef" :class="hlClass('contact')">
            <p class="text-sm font-bold text-[#1C1917]">Hubungi kami</p>
            <p class="mt-1.5 text-xs text-[#57534E]">WhatsApp: <strong class="tabular-nums text-[#1C1917]">+62 {{ cleanWa || '-' }}</strong></p>
            <p v-if="state.phone" class="mt-1 text-xs text-[#57534E]">Telepon: <strong class="tabular-nums text-[#1C1917]">{{ state.phone }}</strong></p>
            <p v-if="cleanIg" class="mt-1 text-xs text-[#57534E]">Instagram: <strong class="text-[#1C1917]">@{{ cleanIg }}</strong></p>
          </div>
        </div>
      </AdminScrollArea>
    </div>
  </aside>
</template>

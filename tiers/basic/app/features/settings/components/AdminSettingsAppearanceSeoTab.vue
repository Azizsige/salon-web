<script setup lang="ts">
import type { SettingsFormState, SettingsTabKey } from '../utils/settingsForm'

const state = defineModel<SettingsFormState>({ required: true })
const props = defineProps<{ activeTab: SettingsTabKey, siteHost: string }>()
const appConfig = useAppConfig()

const monogram = computed(() => (state.value.salonName.trim()[0] || 'K').toUpperCase())
const countClass = (len: number, target: number) =>
  len > target * 0.9 ? 'text-[#92400E] font-semibold' : 'text-[#57534E]'
const snippetTitle = computed(() => state.value.seoTitle.trim() || state.value.salonName || 'Nama Salon')
const snippetDesc = computed(() => state.value.seoDescription.trim() || state.value.heroSubtitle || state.value.aboutText)
</script>

<template>
  <section v-if="props.activeTab === 'tampilan'" class="space-y-5 rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
    <div class="flex items-center gap-4">
      <div class="flex h-18 w-18 shrink-0 items-center justify-center rounded-2xl border border-[#E7E2D9] bg-[#FAF8F4] font-serif text-2xl font-bold text-[#1C1917]">
        {{ monogram }}
      </div>
      <div class="min-w-0">
        <p class="text-sm font-semibold text-[#1C1917]">Logo dan warna saat ini</p>
        <p class="mt-0.5 text-xs leading-relaxed text-[#57534E]">
          Warna aksen (<strong class="text-[#1C1917]">{{ appConfig.salonBrand?.primaryColor || 'pink' }}</strong>) dan logo diatur saat konfigurasi situs. Butuh perubahan? Hubungi tim kami.
        </p>
      </div>
    </div>

    <div class="relative overflow-hidden rounded-2xl border border-dashed border-[#D6CFC3] bg-[#FAF8F4]">
      <div class="pointer-events-none select-none p-5 opacity-55 blur-[2.5px]" aria-hidden="true">
        <p class="text-sm font-semibold text-[#1C1917]">Unggah logo dan warna aksen sendiri</p>
        <div class="mt-3 flex gap-2">
          <span class="h-7 w-7 rounded-full bg-[#BE185D]" />
          <span class="h-7 w-7 rounded-full bg-[#1C1917]" />
          <span class="h-7 w-7 rounded-full bg-[#0F766E]" />
          <span class="h-7 w-7 rounded-full bg-[#B45309]" />
        </div>
      </div>
      <div class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[#FAF8F4]/70 p-4 text-center">
        <UBadge class="rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 text-[11px] font-bold text-[#92400E]">Standard</UBadge>
        <p class="text-sm font-semibold text-[#1C1917]">Ganti logo dan warna aksen sendiri</p>
        <UButton to="/admin/upgrade" size="xs" variant="outline" color="neutral" class="min-h-9 rounded-xl border-[#E7E2D9] bg-white px-3.5 text-xs font-semibold text-[#1C1917] hover:bg-[#F7F5F1]">
          Lihat paket Standard
        </UButton>
      </div>
    </div>
  </section>

  <section v-else-if="props.activeTab === 'seo'" class="space-y-5 rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
    <div>
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <label for="sf-seoTitle" class="text-sm font-semibold text-[#1C1917]">Judul di Google</label>
        <span class="text-xs tabular-nums" :class="countClass(state.seoTitle.length, 60)">{{ state.seoTitle.length }}/60</span>
      </div>
      <UInput id="sf-seoTitle" v-model="state.seoTitle" maxlength="120" placeholder="Kala Hair Studio - Salon Rambut di Jakarta Selatan" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
    </div>

    <div>
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <label for="sf-seoDescription" class="text-sm font-semibold text-[#1C1917]">Deskripsi di Google</label>
        <span class="text-xs tabular-nums" :class="countClass(state.seoDescription.length, 160)">{{ state.seoDescription.length }}/160</span>
      </div>
      <UTextarea id="sf-seoDescription" v-model="state.seoDescription" :rows="3" maxlength="300" placeholder="Ringkasan 1-2 kalimat yang menarik orang untuk mengeklik." class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
    </div>

    <div class="rounded-xl border border-[#E7E2D9] bg-[#FAF8F4] p-4">
      <p class="mb-2 text-xs font-medium text-[#57534E]">Tampilan di hasil pencarian</p>
      <p class="text-xs text-[#57534E]">{{ siteHost }}</p>
      <p class="mt-0.5 text-base font-medium text-[#1A0DAB]">{{ snippetTitle }}</p>
      <p class="mt-1 line-clamp-2 text-sm text-[#57534E]">{{ snippetDesc }}</p>
    </div>
  </section>
</template>

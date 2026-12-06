<script setup lang="ts">
import type { SettingsFormState } from '../utils/settingsForm'

const state = defineModel<SettingsFormState>({ required: true })
defineProps<{ errors: Record<string, string> }>()

const countClass = (len: number, target: number) =>
  len > target * 0.9 ? 'text-[#92400E] font-semibold' : 'text-[#57534E]'
</script>

<template>
  <section class="space-y-5 rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
    <div>
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <label for="sf-salonName" class="text-sm font-semibold text-[#1C1917]">Nama salon <span class="text-[#B91C1C]">*</span></label>
        <span class="text-xs tabular-nums" :class="countClass(state.salonName.length, 40)">{{ state.salonName.length }}/40</span>
      </div>
      <UInput id="sf-salonName" v-model="state.salonName" maxlength="120" placeholder="Kala Hair Studio" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
      <p v-if="errors.salonName" class="mt-1.5 text-xs text-[#B91C1C]">{{ errors.salonName }}</p>
    </div>

    <div>
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <label for="sf-heroTitle" class="text-sm font-semibold text-[#1C1917]">Judul utama halaman <span class="text-[#B91C1C]">*</span></label>
        <span class="text-xs tabular-nums" :class="countClass(state.heroTitle.length, 60)">{{ state.heroTitle.length }}/60</span>
      </div>
      <UInput id="sf-heroTitle" v-model="state.heroTitle" maxlength="160" placeholder="Perawatan rambut tenang untuk rutinitas harian Anda" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
      <p class="mt-1.5 text-xs text-[#57534E]">Kalimat besar pertama yang dibaca pengunjung.</p>
      <p v-if="errors.heroTitle" class="mt-1 text-xs text-[#B91C1C]">{{ errors.heroTitle }}</p>
    </div>

    <div>
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <label for="sf-heroSubtitle" class="text-sm font-semibold text-[#1C1917]">Subjudul <span class="text-[#B91C1C]">*</span></label>
        <span class="text-xs tabular-nums" :class="countClass(state.heroSubtitle.length, 140)">{{ state.heroSubtitle.length }}/140</span>
      </div>
      <UTextarea id="sf-heroSubtitle" v-model="state.heroSubtitle" :rows="2" maxlength="500" placeholder="Ringkasan layanan utama dan lokasi salon" class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
      <p v-if="errors.heroSubtitle" class="mt-1 text-xs text-[#B91C1C]">{{ errors.heroSubtitle }}</p>
    </div>

    <div>
      <div class="mb-1.5 flex items-center justify-between gap-2">
        <label for="sf-aboutText" class="text-sm font-semibold text-[#1C1917]">Tentang salon <span class="text-[#B91C1C]">*</span></label>
        <span class="text-xs tabular-nums" :class="countClass(state.aboutText.length, 500)">{{ state.aboutText.length }}/500</span>
      </div>
      <UTextarea id="sf-aboutText" v-model="state.aboutText" :rows="5" maxlength="1500" placeholder="Cerita singkat konsep perawatan dan pengalaman di salon" class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
      <p v-if="errors.aboutText" class="mt-1 text-xs text-[#B91C1C]">{{ errors.aboutText }}</p>
    </div>
  </section>
</template>

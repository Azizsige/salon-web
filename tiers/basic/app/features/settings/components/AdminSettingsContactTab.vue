<script setup lang="ts">
import { extractIgSlug, normalizeLocalWa, type SettingsFormState } from '../utils/settingsForm'

const state = defineModel<SettingsFormState>({ required: true })
defineProps<{ errors: Record<string, string> }>()

const cleanWa = computed(() => normalizeLocalWa(state.value.whatsappLocal))
const waLink = computed(() => `https://wa.me/62${cleanWa.value}`)
const cleanIg = computed(() => extractIgSlug(state.value.instagramHandle))

function onWaInput(val: string | number) {
  state.value.whatsappLocal = String(val ?? '').replace(/[^\d\s+]/g, '')
}
</script>

<template>
  <section class="space-y-5 rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
    <div>
      <label for="sf-whatsappLocal" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">
        Nomor WhatsApp <span class="text-[#B91C1C]">*</span>
      </label>
      <div class="flex items-stretch">
        <span class="inline-flex min-h-11 items-center rounded-l-xl border border-r-0 border-[#E7E2D9] bg-[#F7F5F1] px-3 text-sm font-medium text-[#57534E]">
          ID +62
        </span>
        <UInput
          id="sf-whatsappLocal"
          :model-value="state.whatsappLocal"
          inputmode="numeric"
          placeholder="81234567890"
          class="flex-1"
          :ui="{ base: 'min-h-11 rounded-l-none bg-white text-[#1C1917] tabular-nums' }"
          @update:model-value="onWaInput"
        />
      </div>
      <p v-if="errors.whatsappLocal" class="mt-1.5 text-xs text-[#B91C1C]">{{ errors.whatsappLocal }}</p>
      <p class="mt-1.5 text-xs text-[#57534E]">
        Tombol WhatsApp di situs akan membuka <strong class="tabular-nums text-[#1C1917]">wa.me/62{{ cleanWa }}</strong>.
        <a v-if="cleanWa.length >= 8" :href="waLink" target="_blank" rel="noopener noreferrer" class="ml-1 font-semibold text-[#9D174D] underline hover:text-[#BE185D]">
          Coba buka ↗
        </a>
      </p>
    </div>

    <div>
      <label for="sf-phone" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">
        Nomor telepon <span class="font-normal text-[#57534E]">(opsional)</span>
      </label>
      <UInput id="sf-phone" v-model="state.phone" placeholder="021-7190018" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917] tabular-nums' }" />
    </div>

    <div>
      <label for="sf-instagramHandle" class="mb-1.5 block text-sm font-semibold text-[#1C1917]">
        Instagram <span class="font-normal text-[#57534E]">(opsional)</span>
      </label>
      <div class="flex items-stretch">
        <span class="inline-flex min-h-11 items-center rounded-l-xl border border-r-0 border-[#E7E2D9] bg-[#F7F5F1] px-3 text-sm text-[#57534E]">
          instagram.com/
        </span>
        <UInput id="sf-instagramHandle" v-model="state.instagramHandle" placeholder="username" class="flex-1" :ui="{ base: 'min-h-11 rounded-l-none bg-white text-[#1C1917]' }" />
      </div>
      <p v-if="cleanIg" class="mt-1.5 text-xs text-[#57534E]">
        Ditampilkan sebagai <strong class="text-[#1C1917]">@{{ cleanIg }}</strong> di halaman salon.
      </p>
    </div>
  </section>
</template>

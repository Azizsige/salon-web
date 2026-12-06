<script setup lang="ts">
const props = defineProps<{
  fieldErrors: Record<string, string[] | undefined>
}>()

const customerName = defineModel<string>('customerName', { required: true })
const customerWhatsapp = defineModel<string>('customerWhatsapp', { required: true })
const notes = defineModel<string>('notes', { required: true })
const website = defineModel<string>('website', { required: true })

const firstError = (field: string) => props.fieldErrors[field]?.[0]
</script>

<template>
  <div class="space-y-5">
    <div class="grid gap-4 sm:grid-cols-2">
      <div class="space-y-1.5">
        <label for="booking-customer-name" class="block text-sm font-medium text-[#171412]">
          Nama Lengkap <span class="text-primary-700" aria-hidden="true">*</span>
        </label>
        <input
          id="booking-customer-name"
          v-model="customerName"
          type="text"
          autocomplete="name"
          placeholder="Nama Anda"
          required
          :aria-invalid="Boolean(firstError('customerName'))"
          class="min-h-11 w-full rounded-sm border bg-white px-3.5 text-sm text-[#171412] placeholder:text-[#78716C] transition-colors focus:border-primary-700"
          :class="firstError('customerName') ? 'border-red-600' : 'border-[#D6CFC4] hover:border-[#A8A29E]'"
        >
        <p v-if="firstError('customerName')" class="text-xs font-medium text-red-700" role="alert">
          {{ firstError('customerName') }}
        </p>
      </div>

      <div class="space-y-1.5">
        <label for="booking-customer-wa" class="block text-sm font-medium text-[#171412]">
          Nomor WhatsApp <span class="text-primary-700" aria-hidden="true">*</span>
        </label>
        <input
          id="booking-customer-wa"
          v-model="customerWhatsapp"
          type="tel"
          inputmode="tel"
          autocomplete="tel"
          placeholder="081234567890"
          required
          :aria-invalid="Boolean(firstError('customerWhatsapp'))"
          class="min-h-11 w-full rounded-sm border bg-white px-3.5 text-sm text-[#171412] placeholder:text-[#78716C] tabular-nums transition-colors focus:border-primary-700"
          :class="firstError('customerWhatsapp') ? 'border-red-600' : 'border-[#D6CFC4] hover:border-[#A8A29E]'"
        >
        <p v-if="firstError('customerWhatsapp')" class="text-xs font-medium text-red-700" role="alert">
          {{ firstError('customerWhatsapp') }}
        </p>
      </div>
    </div>

    <div class="space-y-1.5">
      <label for="booking-notes" class="block text-sm font-medium text-[#171412]">
        Catatan Tambahan <span class="font-normal text-[#57534E]">(opsional)</span>
      </label>
      <textarea
        id="booking-notes"
        v-model="notes"
        rows="3"
        maxlength="500"
        placeholder="Misal: rambut pernah diwarnai, ingin konsultasi warna terlebih dahulu"
        class="w-full rounded-sm border border-[#D6CFC4] bg-white px-3.5 py-2.5 text-sm text-[#171412] placeholder:text-[#78716C] transition-colors hover:border-[#A8A29E] focus:border-primary-700"
      />
    </div>

    <!-- Honeypot trap for automated bots -->
    <div class="sr-only" aria-hidden="true">
      <label for="booking-website">Website</label>
      <input id="booking-website" v-model="website" type="text" tabindex="-1" autocomplete="off">
    </div>
  </div>
</template>

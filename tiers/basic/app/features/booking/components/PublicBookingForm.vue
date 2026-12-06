<script setup lang="ts">
import type { PublicServiceItem } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{
  services: PublicServiceItem[]
  todayIso: string
  submitting: boolean
  errorMessage: string
  fieldErrors: Record<string, string[] | undefined>
}>()

const form = defineModel<{
  serviceId: string
  requestedDate: string
  requestedTime: string
  customerName: string
  customerWhatsapp: string
  notes: string
  website: string
}>({ required: true })

const emit = defineEmits<{ submit: [] }>()
const firstError = (field: string) => props.fieldErrors[field]?.[0]
</script>

<template>
  <form class="space-y-5 rounded-sm border border-[#E5DDD2] bg-white p-6 shadow-[0_24px_56px_-28px_rgba(23,20,18,0.1)] sm:p-8" novalidate @submit.prevent="emit('submit')">
    <div v-if="errorMessage" role="alert" class="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
      {{ errorMessage }}
    </div>

    <div class="space-y-1.5">
      <label for="booking-service" class="block text-sm font-medium text-[#171412]">
        Pilih Layanan <span class="text-primary-700" aria-hidden="true">*</span>
      </label>
      <select
        id="booking-service"
        v-model="form.serviceId"
        required
        :aria-invalid="Boolean(firstError('serviceId'))"
        class="min-h-11 w-full rounded-sm border bg-white px-3.5 text-sm text-[#171412] transition-colors focus:border-primary-700"
        :class="firstError('serviceId') ? 'border-red-600' : 'border-[#D6CFC4] hover:border-[#A8A29E]'"
      >
        <option value="" disabled>Pilih layanan perawatan...</option>
        <option v-for="svc in services" :key="svc.id" :value="svc.id">
          {{ svc.name }} ({{ formatDuration(svc.durationMinutes) }}, {{ formatIdr(svc.priceIdr) }})
        </option>
      </select>
      <p v-if="firstError('serviceId')" class="text-xs font-medium text-red-700" role="alert">
        {{ firstError('serviceId') }}
      </p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2">
      <div class="space-y-1.5">
        <label for="booking-requested-date" class="block text-sm font-medium text-[#171412]">
          Tanggal Kunjungan <span class="text-primary-700" aria-hidden="true">*</span>
        </label>
        <input
          id="booking-requested-date"
          v-model="form.requestedDate"
          type="date"
          :min="todayIso"
          required
          :aria-invalid="Boolean(firstError('requestedDate'))"
          class="min-h-11 w-full rounded-sm border bg-white px-3.5 text-sm text-[#171412] tabular-nums transition-colors focus:border-primary-700"
          :class="firstError('requestedDate') ? 'border-red-600' : 'border-[#D6CFC4] hover:border-[#A8A29E]'"
        >
        <p v-if="firstError('requestedDate')" class="text-xs font-medium text-red-700" role="alert">
          {{ firstError('requestedDate') }}
        </p>
      </div>

      <BookingTimeInput
        v-model="form.requestedTime"
        input-id="booking-requested-time"
        :error="firstError('requestedTime')"
      />
    </div>

    <PublicBookingContactFields
      v-model:customer-name="form.customerName"
      v-model:customer-whatsapp="form.customerWhatsapp"
      v-model:notes="form.notes"
      v-model:website="form.website"
      :field-errors="fieldErrors"
    />

    <button
      type="submit"
      :disabled="submitting"
      class="inline-flex min-h-12 w-full items-center justify-center rounded-sm bg-primary-700 px-6 text-sm font-medium text-white transition-colors hover:bg-primary-800 active:bg-primary-900 disabled:opacity-60"
    >
      {{ submitting ? 'Mengirim permintaan...' : 'Kirim Permintaan Booking' }}
    </button>
  </form>
</template>

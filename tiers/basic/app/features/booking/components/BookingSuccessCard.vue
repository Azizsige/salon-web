<script setup lang="ts">
import type { PublicBookingCreated } from '../../../../../../shared/types/booking'
import { buildCustomerBookingWaUrl, formatBookingDate } from '../utils/bookingStatus'

const props = defineProps<{
  booking: PublicBookingCreated
}>()

const emit = defineEmits<{
  reset: []
}>()

const waUrl = computed(() => buildCustomerBookingWaUrl(props.booking))
</script>

<template>
  <div class="space-y-6 rounded-sm border border-[#E5DDD2] bg-white p-6 sm:p-8" role="status" aria-live="polite">
    <div class="flex flex-wrap items-start justify-between gap-3 border-b border-[#EAE2D7] pb-5">
      <div>
        <p class="text-xs font-semibold tracking-[0.14em] text-emerald-800 uppercase">
          Permintaan Tercatat
        </p>
        <h3 class="mt-1 font-serif text-2xl font-semibold text-[#171412] sm:text-3xl">
          Kode Booking {{ booking.bookingCode }}
        </h3>
      </div>
      <span class="inline-flex items-center gap-1.5 rounded-sm border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
        <span class="h-1.5 w-1.5 rounded-full bg-amber-600" aria-hidden="true" />
        Menunggu Konfirmasi
      </span>
    </div>

    <dl class="grid gap-4 text-sm sm:grid-cols-2">
      <div>
        <dt class="text-xs font-medium text-[#57534E]">Layanan</dt>
        <dd class="mt-1 font-semibold text-[#171412]">{{ booking.serviceName }}</dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-[#57534E]">Estimasi Biaya &amp; Durasi</dt>
        <dd class="mt-1 font-semibold text-[#171412] tabular-nums">
          {{ formatIdr(booking.servicePriceIdr) }} / {{ formatDuration(booking.serviceDurationMinutes) }}
        </dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-[#57534E]">Jadwal Diminta</dt>
        <dd class="mt-1 font-semibold text-[#171412] tabular-nums">
          {{ formatBookingDate(booking.requestedDate) }}, pukul {{ booking.requestedTime }}
        </dd>
      </div>
      <div>
        <dt class="text-xs font-medium text-[#57534E]">Nama &amp; WhatsApp</dt>
        <dd class="mt-1 font-semibold text-[#171412]">
          {{ booking.customerName }} ({{ booking.customerWhatsapp }})
        </dd>
      </div>
    </dl>

    <p class="rounded-sm bg-[#FAF7F2] px-4 py-3 text-xs leading-relaxed text-[#57534E]">
      Admin {{ booking.salonName }} akan menghubungi nomor WhatsApp Anda untuk konfirmasi akhir jadwal. Simpan kode booking di atas sebagai referensi.
    </p>

    <div class="flex flex-wrap gap-3">
      <a
        v-if="waUrl"
        :href="waUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex min-h-11 items-center justify-center rounded-sm bg-primary-700 px-5 text-sm font-medium text-white transition-colors hover:bg-primary-800"
      >
        Kirim Kode ke WhatsApp Studio
      </a>
      <button
        type="button"
        class="inline-flex min-h-11 items-center justify-center rounded-sm border border-[#171412] px-5 text-sm font-medium text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#FAF7F2]"
        @click="emit('reset')"
      >
        Buat Permintaan Lain
      </button>
    </div>
  </div>
</template>

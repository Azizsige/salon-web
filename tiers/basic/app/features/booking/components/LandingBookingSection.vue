<script setup lang="ts">
import type { PublicServiceCategory, PublicSiteSettings } from '../../../../../../shared/types/publicLanding'
import { usePublicBooking } from '../composables/usePublicBooking'

const props = defineProps<{
  categories: PublicServiceCategory[]
  settings: PublicSiteSettings
}>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)
const booking = usePublicBooking()
const allServices = computed(() => props.categories.flatMap(cat => cat.services))

watch(allServices, (list) => {
  if (!booking.form.serviceId && list[0]) booking.form.serviceId = list[0].id
}, { immediate: true })

const selectedService = computed(() =>
  allServices.value.find(item => item.id === booking.form.serviceId) ?? null,
)
const fallbackWaUrl = computed(() =>
  props.settings.whatsappNumber
    ? buildWhatsAppUrl(
        props.settings.whatsappNumber,
        `Halo ${props.settings.salonName}, saya ingin bertanya ketersediaan jadwal perawatan.`,
      )
    : '',
)
</script>

<template>
  <section id="booking" ref="sectionRef" :class="revealClass" class="border-b border-[#E5DDD2] bg-[#FAF7F2] py-16 sm:py-24">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
      <div class="space-y-6 lg:col-span-5">
        <div class="space-y-3">
          <div class="flex items-center gap-4">
            <span class="font-serif text-xl italic text-[#57534E]">06</span>
            <span class="h-px w-10 bg-primary-700" aria-hidden="true" />
            <span class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">Reservasi Jadwal</span>
          </div>
          <h2 class="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-tight text-[#171412]">
            Buat Permintaan Booking
          </h2>
          <p class="text-sm leading-relaxed text-[#57534E]">
            Pilih layanan dan jadwal kunjungan yang Anda inginkan. Permintaan tercatat otomatis dan admin kami mengonfirmasi ketersediaan melalui WhatsApp.
          </p>
        </div>

        <div v-if="selectedService" class="space-y-2 rounded-sm border border-[#E5DDD2] bg-white p-5">
          <p class="text-xs font-semibold tracking-[0.12em] text-[#57534E] uppercase">Layanan Dipilih</p>
          <p class="font-serif text-2xl font-medium text-[#171412]">{{ selectedService.name }}</p>
          <p class="text-sm font-semibold text-primary-700 tabular-nums">
            {{ formatIdr(selectedService.priceIdr) }} / {{ formatDuration(selectedService.durationMinutes) }}
          </p>
          <p v-if="selectedService.description" class="text-xs leading-relaxed text-[#57534E]">
            {{ selectedService.description }}
          </p>
        </div>

        <div v-if="fallbackWaUrl" class="border-t border-[#DFD7CB] pt-5 text-sm text-[#57534E]">
          <p>Ingin konsultasi langsung sebelum menentukan layanan?</p>
          <a
            :href="fallbackWaUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="mt-2 inline-flex min-h-11 items-center font-semibold text-[#171412] underline decoration-[#A8A29E] underline-offset-4 hover:text-primary-700 hover:decoration-primary-700"
          >
            Chat WhatsApp {{ settings.salonName }}
          </a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <div v-if="allServices.length === 0" class="rounded-sm border border-[#E5DDD2] bg-white p-8 text-sm text-[#57534E]">
          Formulir booking akan aktif setelah layanan perawatan ditambahkan melalui Panel Admin.
        </div>

        <BookingSuccessCard
          v-else-if="booking.createdBooking.value"
          :booking="booking.createdBooking.value"
          @reset="booking.resetForm(allServices[0]?.id ?? '')"
        />

        <PublicBookingForm
          v-else
          v-model="booking.form"
          :services="allServices"
          :today-iso="booking.todayIso.value"
          :submitting="booking.submitting.value"
          :error-message="booking.errorMessage.value"
          :field-errors="booking.fieldErrors.value"
          @submit="booking.submit()"
        />
      </div>
    </div>
  </section>
</template>

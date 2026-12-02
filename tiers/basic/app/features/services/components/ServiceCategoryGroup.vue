<script setup lang="ts">
import type { PublicServiceCategory } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{
  category: PublicServiceCategory
  whatsappNumber?: string
  salonName?: string
}>()

function serviceWaLink(serviceName: string) {
  if (!props.whatsappNumber) return ''
  return buildWhatsAppUrl(
    props.whatsappNumber,
    `Halo ${props.salonName || 'Studio'}, saya ingin menanyakan jadwal untuk layanan ${serviceName}.`,
  )
}
</script>

<template>
  <div class="space-y-4">
    <div class="flex items-baseline justify-between border-b border-[#171412] pb-2.5">
      <h3 class="font-serif text-2xl font-semibold tracking-tight text-[#171412] sm:text-3xl">
        {{ category.name }}
      </h3>
      <span class="text-xs font-medium tracking-wider text-[#57534E] uppercase tabular-nums">
        {{ category.services.length }} layanan
      </span>
    </div>

    <ul class="divide-y divide-[#EAE2D7]">
      <li
        v-for="service in category.services"
        :key="service.id"
        class="group flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
      >
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex items-baseline gap-3">
            <p class="text-base font-medium text-[#171412]">
              {{ service.name }}
            </p>
            <span class="hidden flex-1 border-b border-dotted border-[#D6CFC4] lg:block" aria-hidden="true" />
          </div>
          <p v-if="service.description" class="max-w-xl text-sm leading-relaxed text-[#57534E]">
            {{ service.description }}
          </p>
        </div>

        <div class="flex shrink-0 flex-wrap items-center gap-4 tabular-nums sm:justify-end">
          <span class="text-xs font-medium text-[#57534E]">
            {{ formatDuration(service.durationMinutes) }}
          </span>
          <span class="text-base font-semibold text-[#171412]">
            {{ formatIdr(service.priceIdr) }}
          </span>
          <a
            v-if="serviceWaLink(service.name)"
            :href="serviceWaLink(service.name)"
            target="_blank"
            rel="noopener noreferrer"
            :aria-label="`Tanya layanan ${service.name} melalui WhatsApp`"
            class="inline-flex min-h-11 items-center rounded-sm border border-[#D8CFC2] px-3.5 text-xs font-medium text-[#171412] transition-colors hover:border-primary-700 hover:bg-primary-700 hover:text-white"
          >
            Pesan
          </a>
        </div>
      </li>
    </ul>
  </div>
</template>

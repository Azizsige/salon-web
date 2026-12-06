<script setup lang="ts">
import type { AdminBookingItem } from '../../../../../../shared/types/booking'
import { BOOKING_STATUS_META, buildAdminConfirmWaUrl, formatBookingDate } from '../utils/bookingStatus'

defineProps<{
  items: AdminBookingItem[]
  salonName: string
}>()

const emit = defineEmits<{
  manage: [item: AdminBookingItem]
}>()
</script>

<template>
  <ul class="space-y-3 md:hidden">
    <li
      v-for="item in items"
      :key="item.id"
      class="space-y-3 rounded-2xl border border-[#E7E2D9] bg-white p-4"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-xs font-semibold text-[#57534E] tabular-nums">{{ item.bookingCode }}</p>
          <p class="mt-0.5 text-sm font-semibold text-[#1C1917]">{{ item.customerName }}</p>
          <p class="text-xs text-[#57534E] tabular-nums">{{ item.customerWhatsapp }}</p>
        </div>
        <span
          class="inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
          :class="BOOKING_STATUS_META[item.status].badgeClass"
        >
          <span class="h-1.5 w-1.5 rounded-full" :class="BOOKING_STATUS_META[item.status].dotClass" aria-hidden="true" />
          {{ BOOKING_STATUS_META[item.status].label }}
        </span>
      </div>

      <div class="rounded-xl bg-[#FAF8F5] px-3 py-2.5 text-xs text-[#44403C]">
        <p class="font-semibold text-[#1C1917]">{{ item.serviceNameSnapshot }}</p>
        <p class="mt-0.5 tabular-nums">
          {{ formatBookingDate(item.requestedDate) }}, {{ item.requestedTime }} · {{ formatDuration(item.serviceDurationSnapshot) }} · {{ formatIdr(item.servicePriceSnapshot) }}
        </p>
      </div>

      <div class="grid grid-cols-2 gap-2">
        <a
          :href="buildAdminConfirmWaUrl(item, salonName)"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-700 hover:text-white"
        >
          <UIcon name="i-lucide-message-circle" aria-hidden="true" class="h-4 w-4" />
          <span>Konfirmasi WA</span>
        </a>
        <UButton
          type="button"
          variant="outline"
          color="neutral"
          class="min-h-11 justify-center rounded-xl"
          @click="emit('manage', item)"
        >
          Ubah Status
        </UButton>
      </div>
    </li>
  </ul>
</template>

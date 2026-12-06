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
  <div class="hidden overflow-x-auto rounded-2xl border border-[#E7E2D9] bg-white md:block">
    <table class="w-full border-collapse text-left text-sm">
      <thead>
        <tr class="border-b border-[#EFEAE1] bg-[#FAF8F5] text-xs font-semibold text-[#57534E]">
          <th class="px-4 py-3.5">Kode &amp; Jadwal</th>
          <th class="px-4 py-3.5">Pelanggan</th>
          <th class="px-4 py-3.5">Layanan</th>
          <th class="px-4 py-3.5">Status</th>
          <th class="px-4 py-3.5 text-right">Aksi</th>
        </tr>
      </thead>
      <tbody class="divide-y divide-[#F0EBE3]">
        <tr v-for="item in items" :key="item.id" class="transition-colors hover:bg-[#FAF8F5]/70">
          <td class="px-4 py-3.5 align-top tabular-nums">
            <p class="font-semibold text-[#1C1917]">{{ item.bookingCode }}</p>
            <p class="mt-0.5 text-xs text-[#57534E]">
              {{ formatBookingDate(item.requestedDate) }}, {{ item.requestedTime }}
            </p>
          </td>
          <td class="px-4 py-3.5 align-top">
            <p class="font-medium text-[#1C1917]">{{ item.customerName }}</p>
            <p class="mt-0.5 text-xs text-[#57534E] tabular-nums">{{ item.customerWhatsapp }}</p>
          </td>
          <td class="px-4 py-3.5 align-top">
            <p class="font-medium text-[#1C1917]">{{ item.serviceNameSnapshot }}</p>
            <p class="mt-0.5 text-xs text-[#57534E] tabular-nums">
              {{ formatDuration(item.serviceDurationSnapshot) }} · {{ formatIdr(item.servicePriceSnapshot) }}
            </p>
          </td>
          <td class="px-4 py-3.5 align-top">
            <span
              class="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold"
              :class="BOOKING_STATUS_META[item.status].badgeClass"
            >
              <span class="h-1.5 w-1.5 rounded-full" :class="BOOKING_STATUS_META[item.status].dotClass" aria-hidden="true" />
              {{ BOOKING_STATUS_META[item.status].label }}
            </span>
          </td>
          <td class="px-4 py-3.5 align-top">
            <div class="flex items-center justify-end gap-2">
              <a
                :href="buildAdminConfirmWaUrl(item, salonName)"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-50 px-3 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-700 hover:text-white"
              >
                <UIcon name="i-lucide-message-circle" aria-hidden="true" class="h-4 w-4" />
                <span>Konfirmasi WA</span>
              </a>
              <UButton
                type="button"
                variant="outline"
                color="neutral"
                size="sm"
                class="min-h-10 rounded-xl px-3"
                @click="emit('manage', item)"
              >
                Ubah Status
              </UButton>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

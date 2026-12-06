<script setup lang="ts">
import type { AdminBookingItem } from '../../../../../../shared/types/booking'
import { formatBookingDate } from '../utils/bookingStatus'

defineProps<{ item: AdminBookingItem }>()
</script>

<template>
  <dl class="grid gap-3 rounded-xl border border-[#EFEAE1] bg-[#FAF8F5] p-4 text-sm sm:grid-cols-2">
    <div>
      <dt class="text-xs text-[#57534E]">Pelanggan</dt>
      <dd class="mt-0.5 font-semibold text-[#1C1917]">{{ item.customerName }}</dd>
      <dd class="text-xs text-[#57534E] tabular-nums">{{ item.customerWhatsapp }}</dd>
    </div>
    <div>
      <dt class="text-xs text-[#57534E]">Jadwal Diminta</dt>
      <dd class="mt-0.5 font-semibold text-[#1C1917] tabular-nums">
        {{ formatBookingDate(item.requestedDate) }}, {{ item.requestedTime }}
      </dd>
    </div>
    <div class="sm:col-span-2">
      <dt class="text-xs text-[#57534E]">Layanan</dt>
      <dd class="mt-0.5 font-semibold text-[#1C1917]">
        {{ item.serviceNameSnapshot }} ({{ formatDuration(item.serviceDurationSnapshot) }} · {{ formatIdr(item.servicePriceSnapshot) }})
      </dd>
    </div>
    <div v-if="item.notes" class="sm:col-span-2">
      <dt class="text-xs text-[#57534E]">Catatan Pelanggan</dt>
      <dd class="mt-0.5 text-xs leading-relaxed text-[#44403C]">{{ item.notes }}</dd>
    </div>
  </dl>
</template>

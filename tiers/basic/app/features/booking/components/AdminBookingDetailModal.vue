<script setup lang="ts">
import type { AdminBookingStatusInput } from '../../../../../../shared/schemas/booking'
import type { AdminBookingItem, BookingStatus } from '../../../../../../shared/types/booking'
import { BOOKING_STATUS_OPTIONS, buildAdminConfirmWaUrl } from '../utils/bookingStatus'

const props = defineProps<{
  item: AdminBookingItem | null
  salonName: string
  saving: boolean
}>()

const open = defineModel<boolean>('open', { default: false })
const emit = defineEmits<{ save: [id: string, payload: AdminBookingStatusInput] }>()

const selectedStatus = ref<BookingStatus>('pending')
const cancelledReason = ref('')

watch(() => props.item, (next) => {
  if (!next) return
  selectedStatus.value = next.status
  cancelledReason.value = next.cancelledReason ?? ''
}, { immediate: true })

const waUrl = computed(() => (props.item ? buildAdminConfirmWaUrl(props.item, props.salonName) : ''))

function onSubmit() {
  if (!props.item) return
  emit('save', props.item.id, {
    status: selectedStatus.value,
    cancelledReason: selectedStatus.value === 'cancelled' ? (cancelledReason.value.trim() || null) : null,
  })
}
</script>

<template>
  <UModal
    v-model:open="open"
    :title="item ? `Detail Booking ${item.bookingCode}` : 'Detail Booking'"
    description="Perbarui status permintaan atau hubungi pelanggan lewat WhatsApp."
    :ui="{ content: 'max-w-lg rounded-2xl bg-white' }"
  >
    <template #body>
      <div v-if="item" class="space-y-5">
        <AdminBookingSummaryBox :item="item" />

        <form id="admin-booking-status-form" class="space-y-4" @submit.prevent="onSubmit">
          <div class="space-y-1.5">
            <label for="admin-booking-status" class="block text-sm font-medium text-[#1C1917]">
              Status Booking
            </label>
            <select
              id="admin-booking-status"
              v-model="selectedStatus"
              class="min-h-11 w-full rounded-xl border border-[#D6CFC4] bg-white px-3.5 text-sm text-[#1C1917] focus:border-[#BE185D]"
            >
              <option v-for="opt in BOOKING_STATUS_OPTIONS" :key="opt.value" :value="opt.value">
                {{ opt.label }}
              </option>
            </select>
          </div>

          <div v-if="selectedStatus === 'cancelled'" class="space-y-1.5">
            <label for="admin-booking-cancel-reason" class="block text-sm font-medium text-[#1C1917]">
              Alasan Pembatalan <span class="font-normal text-[#57534E]">(opsional)</span>
            </label>
            <textarea
              id="admin-booking-cancel-reason"
              v-model="cancelledReason"
              rows="2"
              maxlength="200"
              placeholder="Misal: jadwal penuh, dijadwalkan ulang lewat WhatsApp"
              class="w-full rounded-xl border border-[#D6CFC4] bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#BE185D]"
            />
          </div>
        </form>
      </div>
    </template>

    <template #footer>
      <div class="flex w-full flex-wrap items-center justify-between gap-2">
        <a v-if="waUrl" :href="waUrl" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-50 px-4 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-700 hover:text-white">
          <UIcon name="i-lucide-message-circle" aria-hidden="true" class="h-4 w-4" />
          <span>Konfirmasi WA</span>
        </a>
        <div class="flex items-center gap-2">
          <UButton type="button" variant="outline" color="neutral" class="min-h-11 rounded-xl" @click="open = false">
            Tutup
          </UButton>
          <UButton type="submit" form="admin-booking-status-form" color="primary" :loading="saving" :disabled="saving" class="min-h-11 rounded-xl bg-[#BE185D] px-5 text-white hover:bg-[#9D174D]">
            Simpan Status
          </UButton>
        </div>
      </div>
    </template>
  </UModal>
</template>

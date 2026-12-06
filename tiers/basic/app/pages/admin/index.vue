<script setup lang="ts">
import type { AdminBookingStatusInput } from '../../../../../shared/schemas/booking'
import type { AdminBookingItem } from '../../../../../shared/types/booking'
import { useAdminBookingQueryState, useAdminBookings } from '../../features/booking/composables/useAdminBookings'

definePageMeta({ layout: 'admin' })
useHead({ title: 'Daftar Booking | Panel Admin Salon' })

const bookings = useAdminBookings()
const qs = useAdminBookingQueryState()
const loadCurrent = () => bookings.fetchBookings(qs.query.value)

watch(qs.query, () => { loadCurrent() }, { immediate: true })

const selectedBooking = ref<AdminBookingItem | null>(null)
const modalOpen = computed({
  get: () => selectedBooking.value !== null,
  set: (v) => { if (!v) selectedBooking.value = null },
})
const saving = ref(false)

async function onSaveStatus(id: string, payload: AdminBookingStatusInput) {
  saving.value = true
  const res = await bookings.updateStatus(id, payload)
  saving.value = false
  if (!res.error) {
    selectedBooking.value = null
    await loadCurrent()
  }
}
</script>

<template>
  <UDashboardPanel id="admin-bookings" data-admin-tier="basic" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader
        title="Daftar Booking"
        subtitle="Kelola permintaan booking masuk, perbarui status, dan konfirmasi pelanggan lewat WhatsApp."
      >
        <template #actions>
          <UButton to="/" target="_blank" variant="outline" color="neutral" class="min-h-11 rounded-xl">
            Lihat Situs
          </UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-6xl space-y-4">
        <AdminBookingsToolbar
          v-model:search="qs.search.value"
          v-model:status="qs.status.value"
          v-model:date="qs.date.value"
          v-model:sort="qs.sort.value"
          :counts="bookings.counts.value"
          :has-active-filter="qs.hasActiveFilter.value"
          @reset="qs.resetFilters()"
        />

        <AdminDataState
          :loading="bookings.loading.value"
          :error="bookings.error.value"
          :empty="bookings.items.value.length === 0"
          loading-label="Memuat daftar permintaan booking..."
          :empty-title="qs.hasActiveFilter.value ? 'Tidak ada booking yang cocok' : 'Belum ada permintaan booking'"
          :empty-description="qs.hasActiveFilter.value ? 'Ubah filter status, tanggal, atau kata kunci pencarian.' : 'Permintaan booking dari formulir halaman publik akan otomatis muncul di daftar ini.'"
          @retry="loadCurrent"
        >
          <AdminBookingsTable
            :items="bookings.items.value"
            :salon-name="bookings.salonName.value"
            @manage="(item) => { selectedBooking = item }"
          />
          <AdminBookingCardList
            :items="bookings.items.value"
            :salon-name="bookings.salonName.value"
            @manage="(item) => { selectedBooking = item }"
          />
          <AdminPaginationBar
            :pagination="bookings.pagination.value"
            item-label="booking"
            @update:page="(p) => { qs.page.value = p }"
            @update:limit="(l) => { qs.limit.value = l }"
          />
        </AdminDataState>
      </div>

      <AdminBookingDetailModal
        v-model:open="modalOpen"
        :item="selectedBooking"
        :salon-name="bookings.salonName.value"
        :saving="saving"
        @save="onSaveStatus"
      />
    </template>
  </UDashboardPanel>
</template>

<script setup lang="ts">
import type { AdminBookingCounts, BookingStatus } from '../../../../../../shared/types/booking'

defineProps<{
  counts: AdminBookingCounts
  hasActiveFilter: boolean
}>()

const search = defineModel<string>('search', { required: true })
const status = defineModel<'all' | BookingStatus>('status', { required: true })
const date = defineModel<string>('date', { required: true })
const sort = defineModel<'terbaru' | 'tanggalAsc' | 'tanggalDesc'>('sort', { required: true })

const emit = defineEmits<{ reset: [] }>()

const tabs: Array<{ value: 'all' | BookingStatus, label: string, key: keyof AdminBookingCounts }> = [
  { value: 'all', label: 'Semua', key: 'all' },
  { value: 'pending', label: 'Pending', key: 'pending' },
  { value: 'confirmed', label: 'Dikonfirmasi', key: 'confirmed' },
  { value: 'done', label: 'Selesai', key: 'done' },
  { value: 'cancelled', label: 'Batal', key: 'cancelled' },
]

const sortOptions = [
  { label: 'Terbaru masuk', value: 'terbaru' },
  { label: 'Jadwal terdekat', value: 'tanggalAsc' },
  { label: 'Jadwal terjauh', value: 'tanggalDesc' },
]
</script>

<template>
  <div class="space-y-3 rounded-2xl border border-[#E7E2D9] bg-white p-4">
    <div role="tablist" aria-label="Filter status booking" class="flex flex-wrap gap-2">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        role="tab"
        :aria-selected="status === tab.value"
        class="inline-flex min-h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors"
        :class="status === tab.value
          ? 'border-[#1C1917] bg-[#1C1917] text-white'
          : 'border-[#E7E2D9] bg-[#FAF8F5] text-[#44403C] hover:border-[#A8A29E] hover:text-[#1C1917]'"
        @click="status = tab.value"
      >
        <span>{{ tab.label }}</span>
        <span
          class="rounded-md px-1.5 py-0.5 text-[11px] tabular-nums"
          :class="status === tab.value ? 'bg-white/20 text-white' : 'bg-white text-[#57534E]'"
        >
          {{ counts[tab.key] }}
        </span>
      </button>
    </div>

    <div class="grid gap-3 md:grid-cols-12">
      <div class="md:col-span-5">
        <UInput
          v-model="search"
          icon="i-lucide-search"
          placeholder="Cari kode booking, nama, WA, atau layanan..."
          aria-label="Cari booking"
          class="w-full"
          :ui="{ base: 'min-h-11 bg-white text-[#1C1917] placeholder:text-[#78716C]' }"
        />
      </div>

      <div class="md:col-span-3">
        <AdminDateField v-model="date" />
      </div>

      <div class="md:col-span-3">
        <USelect
          v-model="sort"
          :items="sortOptions"
          value-key="value"
          aria-label="Urutkan booking"
          class="w-full"
          :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }"
        />
      </div>

      <div class="flex items-center md:col-span-1 md:justify-end">
        <UButton
          v-if="hasActiveFilter"
          type="button"
          variant="outline"
          color="neutral"
          class="min-h-11 w-full justify-center md:w-auto"
          @click="emit('reset')"
        >
          Reset
        </UButton>
      </div>
    </div>
  </div>
</template>

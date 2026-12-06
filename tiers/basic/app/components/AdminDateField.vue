<script setup lang="ts">
import { parseDate, type CalendarDate, type DateValue } from '@internationalized/date'

const model = defineModel<string>({ default: '' })
const popoverOpen = ref(false)
const internalDate = shallowRef<CalendarDate | undefined>(undefined)

function toCalendarDate(iso: string): CalendarDate | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return undefined
  try { return parseDate(iso) } catch { return undefined }
}

watch(model, (next) => {
  const parsed = toCalendarDate(next)
  if (parsed?.toString() !== internalDate.value?.toString()) internalDate.value = parsed
}, { immediate: true })

function onDateChange(val: DateValue | null | undefined) {
  const next = val ? val.toString().slice(0, 10) : ''
  internalDate.value = toCalendarDate(next)
  model.value = next
}

function onCalendarSelect(val: unknown) {
  if (!val || Array.isArray(val) || typeof val !== 'object' || !('year' in val)) return
  onDateChange(val as DateValue)
  popoverOpen.value = false
}

function clearDate() {
  internalDate.value = undefined
  model.value = ''
}
</script>

<template>
  <UInputDate
    :model-value="internalDate"
    locale="id-ID"
    color="neutral"
    variant="outline"
    class="w-full"
    :ui="{ base: 'min-h-11 w-full bg-white text-[#1C1917] pe-16' }"
    @update:model-value="(v) => onDateChange(v as DateValue | null | undefined)"
  >
    <template #trailing>
      <div class="flex items-center gap-0.5">
        <UButton v-if="model" type="button" color="neutral" variant="link" size="xs" icon="i-lucide-x" aria-label="Hapus tanggal" class="px-1 text-[#57534E]" @click="clearDate" />
        <UPopover v-model:open="popoverOpen" :content="{ align: 'end' }">
          <UButton type="button" color="neutral" variant="link" size="sm" icon="i-lucide-calendar" aria-label="Pilih tanggal" class="px-1 text-[#57534E] hover:text-[#BE185D]" />
          <template #content>
            <UCalendar :model-value="internalDate" locale="id-ID" color="primary" class="p-2" @update:model-value="onCalendarSelect" />
          </template>
        </UPopover>
      </div>
    </template>
  </UInputDate>
</template>

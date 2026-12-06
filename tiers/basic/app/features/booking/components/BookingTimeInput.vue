<script setup lang="ts">
const time = defineModel<string>({ default: '10:00' })

defineProps<{
  inputId?: string
  error?: string
}>()
</script>

<template>
  <div class="space-y-1.5" data-tier="basic">
    <label :for="inputId || 'booking-requested-time'" class="block text-sm font-medium text-[#171412]">
      Jam yang Diinginkan <span class="text-primary-700" aria-hidden="true">*</span>
    </label>
    <input
      :id="inputId || 'booking-requested-time'"
      v-model="time"
      type="time"
      required
      :aria-invalid="Boolean(error)"
      class="min-h-11 w-full rounded-sm border bg-white px-3.5 text-sm text-[#171412] tabular-nums transition-colors focus:border-primary-700"
      :class="error ? 'border-red-600' : 'border-[#D6CFC4] hover:border-[#A8A29E]'"
    >
    <p v-if="error" class="text-xs font-medium text-red-700" role="alert">
      {{ error }}
    </p>
    <p v-else class="text-xs text-[#57534E]">
      Admin akan mengonfirmasi ketersediaan jam melalui WhatsApp.
    </p>
  </div>
</template>

<script setup lang="ts">
const time = defineModel<string>({ default: '10:00' })
const slots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00']

defineProps<{
  inputId?: string
  error?: string
}>()
</script>

<template>
  <div class="space-y-1.5" data-tier="standard">
    <label :for="inputId || 'booking-requested-time'" class="block text-sm font-medium text-[#171412]">
      Pilih Slot Tersedia <span class="text-primary-700" aria-hidden="true">*</span>
    </label>
    <USelect :id="inputId || 'booking-requested-time'" v-model="time" :items="slots" class="w-full" />
    <p v-if="error" class="text-xs font-medium text-red-700" role="alert">
      {{ error }}
    </p>
  </div>
</template>

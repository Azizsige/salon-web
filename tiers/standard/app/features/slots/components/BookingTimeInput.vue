<script setup lang="ts">
const time = defineModel<string>({ default: '10:00' })
const slots = ['09:00', '10:00', '11:00', '13:00', '14:00', '15:00']
</script>

<template>
  <div class="space-y-1.5" data-tier="standard">
    <label class="block text-sm font-medium text-stone-700">
      Pilih Slot Tersedia (Standard — anti double booking)
    </label>
    <USelect v-model="time" :items="slots" />
  </div>
</template>

<script setup lang="ts">
const time = defineModel<string>({ default: '10:00' })
</script>

<template>
  <div class="space-y-1.5" data-tier="basic">
    <label class="block text-sm font-medium text-stone-700">
      Jam Permintaan (Basic — input bebas)
    </label>
    <UInput v-model="time" type="time" />
  </div>
</template>

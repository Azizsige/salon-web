<script setup lang="ts">
const { data: ping } = await useFetch('/api/ping')
const { data: spike } = await useFetch('/api/public/spike')
const selectedTime = ref('10:00')
</script>

<template>
  <main class="min-h-screen bg-[#FAF8F5] text-stone-900 px-6 py-12">
    <div class="mx-auto max-w-2xl space-y-6">
      <header class="space-y-2 border-b border-stone-200 pb-4">
        <p class="text-xs font-medium uppercase tracking-widest text-stone-500">
          Tahap 1 · Spike &amp; Hello World
        </p>
        <h1 class="text-3xl font-semibold tracking-tight">
          Web Salon
        </h1>
      </header>

      <UCard>
        <template #header>
          <span class="font-medium">Status Database (GET /api/ping)</span>
        </template>
        <pre class="text-xs overflow-x-auto text-stone-700">{{ ping }}</pre>
      </UCard>

      <UCard>
        <template #header>
          <span class="font-medium">Spike Nuxt Layers</span>
        </template>
        <div class="space-y-4">
          <BookingTimeInput v-model="selectedTime" />
          <div class="text-sm text-stone-600">
            Service layer aktif: <strong>{{ spike?.tier }}</strong> ({{ spike?.mode }})
          </div>
          <UButton to="/admin" variant="soft">
            Buka Halaman /admin
          </UButton>
        </div>
      </UCard>
    </div>
  </main>
</template>

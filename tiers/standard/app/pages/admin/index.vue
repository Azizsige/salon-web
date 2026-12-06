<script setup lang="ts">
definePageMeta({ layout: 'admin' })

useHead({
  title: 'Dashboard Ringkas | Panel Admin Salon',
})
</script>

<template>
  <UDashboardPanel id="admin-dashboard-standard" data-admin-tier="standard" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader
        title="Dashboard Ringkas"
        subtitle="Ringkasan operasional harian Paket Standard."
      >
        <template #actions>
          <UButton to="/" target="_blank" variant="outline" color="neutral" class="min-h-11">
            Lihat Situs
          </UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto max-w-4xl">
        <section class="rounded-xl border border-[#E7E5E4] bg-white p-6 space-y-2">
          <p class="text-xs font-semibold text-[#9D174D]">
            Paket Standard
          </p>
          <h2 class="text-lg font-semibold text-[#1C1917]">
            Halaman awal /admin ditimpa oleh layer Standard
          </h2>
          <p class="text-sm leading-relaxed text-[#57534E]">
            Metrik booking hari ini, booking minggu ini, dan layanan terlaris akan terhubung ke tabel bookings pada Tahap 7. Seluruh menu pengelolaan konten tetap aktif di sidebar.
          </p>
        </section>
      </div>
    </template>
  </UDashboardPanel>
</template>

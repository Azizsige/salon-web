<script setup lang="ts">
definePageMeta({ layout: 'admin' })

useHead({
  title: 'Daftar Booking | Panel Admin Salon',
})

const quickLinks = [
  {
    to: '/admin/services',
    title: 'Layanan & Kategori',
    detail: 'Atur menu perawatan, harga Rupiah, dan durasi.',
    icon: 'i-heroicons-scissors',
  },
  {
    to: '/admin/staff',
    title: 'Profil Stylist',
    detail: 'Kelola tim stylist, peran, dan foto potret.',
    icon: 'i-heroicons-user-group',
  },
  {
    to: '/admin/gallery',
    title: 'Galeri Hasil Kerja',
    detail: 'Unggah foto terkompresi beserta tag layanan.',
    icon: 'i-heroicons-photo',
  },
  {
    to: '/admin/settings',
    title: 'Pengaturan Situs',
    detail: 'Ubah hero, alamat, WhatsApp, dan jam buka teks.',
    icon: 'i-heroicons-cog-6-tooth',
  },
]
</script>

<template>
  <UDashboardPanel id="admin-bookings" data-admin-tier="basic" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader
        title="Daftar Booking"
        subtitle="Kelola permintaan booking masuk dari halaman publik salon."
      >
        <template #actions>
          <UButton to="/" target="_blank" variant="outline" color="neutral" class="min-h-11">
            Lihat Situs
          </UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto max-w-4xl space-y-6">
        <section class="rounded-xl border border-[#E7E5E4] bg-white p-6">
          <p class="text-xs font-semibold text-[#9D174D]">
            Paket Basic
          </p>
          <h2 class="mt-1 text-lg font-semibold text-[#1C1917]">
            Belum ada permintaan booking yang masuk
          </h2>
          <p class="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
            Formulir booking publik dan pengelolaan status (Pending, Dikonfirmasi, Selesai, Batal) diaktifkan pada Tahap 5. Sambil menunggu, Anda sudah dapat mengelola seluruh konten halaman salon dari panel ini.
          </p>
        </section>

        <section aria-label="Pintasan pengelolaan konten" class="space-y-3">
          <h2 class="text-sm font-semibold text-[#57534E]">
            Kelola konten halaman publik
          </h2>
          <div class="grid gap-3 sm:grid-cols-2">
            <NuxtLink
              v-for="item in quickLinks"
              :key="item.to"
              :to="item.to"
              class="flex min-h-20 items-start gap-3.5 rounded-xl border border-[#E7E5E4] bg-white p-4 transition-colors hover:border-[#BE185D] hover:bg-[#FDF2F8]/40"
            >
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#FAF8F5] text-[#1C1917]">
                <UIcon :name="item.icon" aria-hidden="true" class="h-5 w-5" />
              </span>
              <span class="min-w-0">
                <span class="block text-sm font-semibold text-[#1C1917]">{{ item.title }}</span>
                <span class="mt-0.5 block text-xs leading-relaxed text-[#57534E]">{{ item.detail }}</span>
              </span>
            </NuxtLink>
          </div>
        </section>
      </div>
    </template>
  </UDashboardPanel>
</template>

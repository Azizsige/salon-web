<script setup lang="ts">
const { adminUser, signOut } = useAdminAuth()
const signingOut = ref(false)

useHead({
  title: 'Panel Admin | Web Salon',
})

async function handleSignOut() {
  signingOut.value = true
  try {
    await signOut()
    await navigateTo('/admin/login', { replace: true })
  } finally {
    signingOut.value = false
  }
}
</script>

<template>
  <main class="min-h-dvh bg-[#FAF8F5] px-4 py-8 text-[#1C1917] sm:px-8" data-admin-tier="basic">
    <div class="mx-auto max-w-2xl space-y-6">
      <header class="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7E5E4] pb-4">
        <div>
          <p class="text-xs font-medium uppercase tracking-wide text-[#57534E]">
            Paket Basic
          </p>
          <h1 class="text-2xl font-semibold tracking-tight">
            Daftar Booking
          </h1>
        </div>

        <div class="flex flex-wrap items-center gap-3">
          <span v-if="adminUser" class="text-sm text-[#57534E]">
            {{ adminUser.email }}
          </span>
          <UButton
            type="button"
            variant="outline"
            color="neutral"
            :loading="signingOut"
            class="min-h-11"
            @click="handleSignOut"
          >
            Keluar
          </UButton>
        </div>
      </header>

      <section class="rounded-xl border border-[#E7E5E4] bg-white p-6 space-y-4">
        <p class="text-sm text-[#57534E]">
          Belum ada permintaan booking. Daftar booking akan aktif di Tahap 5 setelah form publik selesai dibuat.
        </p>
        <div class="flex flex-wrap gap-3">
          <UButton to="/admin/storage-test" color="primary" class="min-h-11 bg-[#BE185D] text-white hover:bg-[#9D174D]">
            Uji Unggah Gambar
          </UButton>
          <UButton to="/" variant="outline" color="neutral" class="min-h-11">
            Lihat Halaman Salon
          </UButton>
        </div>
      </section>
    </div>
  </main>
</template>

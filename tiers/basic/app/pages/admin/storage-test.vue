<script setup lang="ts">
useHead({
  title: 'Uji Unggah Gambar | Panel Admin',
})
</script>

<template>
  <main class="min-h-dvh bg-[#FAF8F5] px-4 py-8 text-[#1C1917] sm:px-8">
    <div class="mx-auto max-w-xl space-y-6">
      <nav aria-label="Navigasi admin">
        <NuxtLink
          to="/admin"
          class="inline-flex min-h-11 items-center rounded-md text-sm font-medium text-[#57534E] underline-offset-4 hover:text-[#1C1917] hover:underline"
        >
          Kembali ke Panel Admin
        </NuxtLink>
      </nav>

      <header class="space-y-1">
        <h1 class="text-2xl font-semibold tracking-tight">
          Uji Unggah Gambar (Storage)
        </h1>
        <p class="text-sm text-[#57534E]">
          Menguji tanda tangan unggah dari server dan unggah langsung dari browser ke ImageKit atau Cloudflare R2.
        </p>
      </header>

      <section class="rounded-xl border border-[#E7E5E4] bg-white p-6">
        <StorageUploadTester />
      </section>
    </div>
  </main>
</template>

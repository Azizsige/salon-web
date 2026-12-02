<script setup lang="ts">
useHead({
  title: 'Masuk Admin | Web Salon',
})
</script>

<template>
  <main class="flex min-h-dvh flex-col items-center justify-center bg-[#FAF8F5] px-4 py-10 text-[#1C1917]">
    <div class="w-full max-w-md space-y-6">
      <header class="space-y-2 text-center">
        <p class="font-serif text-xl font-semibold tracking-tight text-[#1C1917]">
          Panel Admin Salon
        </p>
        <h1 class="text-2xl font-semibold tracking-tight text-[#1C1917]">
          Masuk ke akun pengelola
        </h1>
        <p class="text-sm text-[#57534E]">
          Gunakan email dan kata sandi admin yang didaftarkan pengelola salon.
        </p>
      </header>

      <section
        aria-label="Formulir masuk admin"
        class="rounded-xl border border-[#E7E5E4] bg-white p-6 shadow-xs sm:p-8"
      >
        <AdminLoginForm />
      </section>

      <nav aria-label="Navigasi kembali" class="text-center">
        <NuxtLink
          to="/"
          class="inline-flex min-h-11 items-center justify-center rounded-md px-3 text-sm font-medium text-[#57534E] underline-offset-4 hover:text-[#1C1917] hover:underline"
        >
          Kembali ke halaman salon
        </NuxtLink>
      </nav>
    </div>
  </main>
</template>

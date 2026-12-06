<script setup lang="ts">
definePageMeta({
  layout: 'public',
})

const { data, status, error, refresh } = await usePublicLanding()
const settings = computed(() => data.value?.settings ?? null)

useSalonSeo(settings)
</script>

<template>
  <div>
    <section v-if="status === 'pending'" class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10">
      <p class="text-sm text-[#57534E]">
        Memuat informasi salon...
      </p>
    </section>

    <section
      v-else-if="error"
      role="alert"
      class="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6"
    >
      <div class="space-y-4 rounded-sm border border-[#E5DDD2] bg-white p-8">
        <h1 class="font-serif text-3xl font-medium text-[#171412]">
          Informasi salon belum dapat dimuat
        </h1>
        <p class="text-sm text-[#57534E]">
          Terjadi kendala saat mengambil data dari server. Silakan muat ulang halaman ini.
        </p>
        <button
          type="button"
          class="min-h-11 rounded-sm bg-primary-700 px-5 text-sm font-medium text-white hover:bg-primary-800"
          @click="refresh()"
        >
          Muat Ulang
        </button>
      </div>
    </section>

    <section
      v-else-if="!settings"
      class="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6"
    >
      <div class="space-y-4 rounded-sm border border-[#E5DDD2] bg-white p-8">
        <h1 class="font-serif text-3xl font-medium text-[#171412]">
          Profil salon belum dikonfigurasi
        </h1>
        <p class="text-sm text-[#57534E]">
          Jalankan seeder awal atau lengkapi pengaturan salon melalui Panel Admin.
        </p>
        <NuxtLink
          to="/admin"
          class="inline-flex min-h-11 items-center rounded-sm bg-primary-700 px-5 text-sm font-medium text-white hover:bg-primary-800"
        >
          Buka Panel Admin
        </NuxtLink>
      </div>
    </section>

    <template v-else>
      <LandingHero :settings="settings" />
      <LandingAbout :settings="settings" />
      <LandingServices
        :categories="data?.categories ?? []"
        :whatsapp-number="settings.whatsappNumber"
        :salon-name="settings.salonName"
      />
      <LandingGallery
        :items="data?.gallery ?? []"
        :whatsapp-number="settings.whatsappNumber"
        :salon-name="settings.salonName"
      />
      <LandingStaff :staff="data?.staff ?? []" />
      <LandingTestimonials
        :testimonials="data?.testimonials ?? []"
        :instagram-url="settings.instagramUrl"
        :salon-name="settings.salonName"
      />
      <LandingBookingSection
        :categories="data?.categories ?? []"
        :settings="settings"
      />
      <LandingLocation :settings="settings" />
    </template>
  </div>
</template>

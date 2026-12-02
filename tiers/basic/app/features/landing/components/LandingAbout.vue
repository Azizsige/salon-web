<script setup lang="ts">
import type { PublicSiteSettings } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{ settings: PublicSiteSettings }>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)
const igHandle = computed(() => extractInstagramHandle(props.settings.instagramUrl))
</script>

<template>
  <section id="tentang" ref="sectionRef" :class="revealClass" class="border-y border-[#DFD7CB] bg-[#EFE9DF] py-16 sm:py-24">
    <div class="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
      <div class="order-2 lg:order-1 lg:col-span-5">
        <div class="overflow-hidden rounded-sm border border-[#D8CFC2] bg-[#E5DDD2]">
          <img
            src="/images/editorial/about-ritual.jpg"
            :alt="`Sudut perawatan kulit kepala dan botol serum alami di ${settings.salonName}`"
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
            class="aspect-3/4 h-auto w-full object-cover"
          >
        </div>
      </div>

      <div class="order-1 space-y-7 lg:order-2 lg:col-span-7">
        <div class="flex items-center gap-4">
          <span class="font-serif text-xl italic text-[#57534E]">01</span>
          <span class="h-px w-10 bg-primary-700" aria-hidden="true" />
          <span class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">
            Tentang Studio
          </span>
        </div>

        <h2 class="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-tight text-[#171412]">
          Ruang perawatan tenang yang dimulai dari <em class="italic">konsultasi personal</em>.
        </h2>

        <p class="max-w-prose text-base leading-relaxed text-[#44403C] sm:text-lg">
          {{ settings.aboutText }}
        </p>

        <dl class="grid gap-5 border-t border-[#D8CFC2] pt-6 sm:grid-cols-3">
          <div>
            <dt class="font-serif text-lg font-semibold text-[#171412]">
              Konsultasi Awal
            </dt>
            <dd class="mt-1 text-sm text-[#44403C]">
              Diskusi bentuk wajah, tekstur rambut, dan target perawatan sebelum mulai.
            </dd>
          </div>
          <div>
            <dt class="font-serif text-lg font-semibold text-[#171412]">
              Produk Terpilih
            </dt>
            <dd class="mt-1 text-sm text-[#44403C]">
              Formula lembut di kulit kepala yang menjaga kilau alami rambut.
            </dd>
          </div>
          <div>
            <dt class="font-serif text-lg font-semibold text-[#171412]">
              Jadwal Teratur
            </dt>
            <dd class="mt-1 text-sm text-[#44403C]">
              Konfirmasi waktu kunjungan melalui WhatsApp agar sesi berjalan tenang.
            </dd>
          </div>
        </dl>

        <div class="flex flex-wrap items-center gap-x-8 gap-y-3 pt-1 text-sm">
          <a
            v-if="settings.instagramUrl"
            :href="settings.instagramUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-11 items-center font-medium text-primary-700 underline underline-offset-4 hover:text-primary-800"
          >
            Lihat keseharian studio di {{ igHandle || 'Instagram' }}
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

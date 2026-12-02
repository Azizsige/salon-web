<script setup lang="ts">
import type { PublicSiteSettings } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{ settings: PublicSiteSettings }>()

const waUrl = computed(() =>
  buildWhatsAppUrl(
    props.settings.whatsappNumber,
    `Halo ${props.settings.salonName}, saya ingin membuat janji perawatan rambut.`,
  ),
)
</script>

<template>
  <section class="mx-auto max-w-7xl px-4 pt-8 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-10">
    <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <div class="space-y-7 lg:col-span-6">
        <p class="text-xs font-medium tracking-[0.14em] text-[#57534E] uppercase">
          {{ settings.address }}
        </p>

        <h1 class="font-serif text-[clamp(2.75rem,5.8vw,4.9rem)] leading-[0.98] font-medium tracking-[-0.025em] text-[#171412]">
          {{ settings.heroTitle }}
        </h1>

        <p class="max-w-lg text-base leading-relaxed text-[#57534E] sm:text-[1.0625rem]">
          {{ settings.heroSubtitle }}
        </p>

        <div class="flex flex-wrap items-center gap-3.5 pt-1">
          <a
            v-if="waUrl"
            :href="waUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-12 items-center justify-center rounded-sm bg-primary-700 px-7 text-sm font-medium text-white transition-colors hover:bg-primary-800 active:bg-primary-900"
          >
            Reservasi via WhatsApp
          </a>
          <a
            href="#layanan"
            class="inline-flex min-h-12 items-center justify-center rounded-sm border border-[#171412] px-7 text-sm font-medium text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#FAF7F2]"
          >
            Lihat Menu Layanan
          </a>
        </div>

        <dl class="grid gap-5 border-t border-[#DFD7CB] pt-7 sm:grid-cols-2">
          <div>
            <dt class="text-xs font-semibold tracking-wider text-[#57534E] uppercase">
              Jam Operasional
            </dt>
            <dd class="mt-1.5">
              <PublicOpeningHours :opening-hours-text="settings.openingHoursText" compact />
            </dd>
          </div>
          <div v-if="settings.phone">
            <dt class="text-xs font-semibold tracking-wider text-[#57534E] uppercase">
              Reservasi Telepon
            </dt>
            <dd class="mt-1.5 text-sm text-[#171412]">
              <a
                :href="`tel:${settings.phone.replace(/[^+\d]/g, '')}`"
                class="inline-flex min-h-11 items-center underline decoration-[#A8A29E] underline-offset-4 hover:decoration-primary-700"
              >
                {{ settings.phone }}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <div class="relative lg:col-span-6">
        <div class="overflow-hidden rounded-sm border border-[#DFD7CB] bg-[#EFE9DF] shadow-[0_28px_60px_-28px_rgba(23,20,18,0.28)]">
          <img
            src="/images/editorial/hero-studio.jpg"
            :alt="`Interior studio ${settings.salonName} dengan cahaya pagi hangat dan cermin lengkung kayu`"
            width="900"
            height="1200"
            fetchpriority="high"
            decoding="async"
            class="aspect-3/4 h-auto w-full object-cover"
          >
        </div>

        <aside
          v-if="settings.openingHoursText"
          class="mt-4 rounded-sm border border-[#DFD7CB] bg-white px-5 py-4 sm:absolute sm:bottom-6 sm:left-6 sm:mt-0 sm:max-w-xs sm:bg-[#FAF7F2]/95"
        >
          <p class="font-serif text-lg font-semibold text-[#171412]">
            {{ settings.salonName }}
          </p>
          <p class="mt-1 text-xs leading-relaxed text-[#57534E]">
            {{ settings.openingHoursText }}
          </p>
        </aside>
      </div>
    </div>
  </section>
</template>

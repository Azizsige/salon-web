<script setup lang="ts">
import type { PublicSiteSettings } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{ settings: PublicSiteSettings }>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)

const waUrl = computed(() =>
  buildWhatsAppUrl(
    props.settings.whatsappNumber,
    `Halo ${props.settings.salonName}, saya ingin bertanya arah lokasi dan jadwal kunjungan.`,
  ),
)
</script>

<template>
  <section id="lokasi" ref="sectionRef" :class="revealClass" class="py-16 sm:py-24">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-14 lg:px-10">
      <div class="space-y-6 lg:col-span-5">
        <div class="space-y-3">
          <div class="flex items-center gap-4">
            <span class="font-serif text-xl italic text-[#57534E]">07</span>
            <span class="h-px w-10 bg-primary-700" aria-hidden="true" />
            <span class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">
              Kunjungi Studio
            </span>
          </div>
          <h2 class="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-tight text-[#171412]">
            Lokasi &amp; Jam Buka
          </h2>
        </div>

        <dl class="space-y-5 border-t border-[#DFD7CB] pt-6 text-sm">
          <div>
            <dt class="text-xs font-semibold tracking-wider text-[#57534E] uppercase">
              Alamat
            </dt>
            <dd class="mt-1.5 leading-relaxed text-[#171412]">
              {{ settings.address }}
            </dd>
          </div>
          <div>
            <dt class="text-xs font-semibold tracking-wider text-[#57534E] uppercase">
              Jam Operasional
            </dt>
            <dd class="mt-1.5">
              <PublicOpeningHours :opening-hours-text="settings.openingHoursText" />
            </dd>
          </div>
          <div v-if="settings.phone">
            <dt class="text-xs font-semibold tracking-wider text-[#57534E] uppercase">
              Telepon
            </dt>
            <dd class="mt-1">
              <a
                :href="`tel:${settings.phone.replace(/[^+\d]/g, '')}`"
                class="inline-flex min-h-11 items-center font-medium text-[#171412] underline underline-offset-4 hover:text-primary-700"
              >
                {{ settings.phone }}
              </a>
            </dd>
          </div>
        </dl>

        <div class="flex flex-wrap gap-3 pt-1">
          <a
            v-if="waUrl"
            :href="waUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-12 items-center rounded-sm bg-primary-700 px-6 text-sm font-medium text-white transition-colors hover:bg-primary-800 active:bg-primary-900"
          >
            Hubungi via WhatsApp
          </a>
          <a
            v-if="settings.mapsLinkUrl"
            :href="settings.mapsLinkUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex min-h-12 items-center rounded-sm border border-[#171412] px-6 text-sm font-medium text-[#171412] transition-colors hover:bg-[#171412] hover:text-[#FAF7F2]"
          >
            Petunjuk Arah
          </a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <LocationMapEmbed
          :embed-url="settings.mapsEmbedUrl"
          :link-url="settings.mapsLinkUrl"
          :salon-name="settings.salonName"
          :address="settings.address"
        />
      </div>
    </div>
  </section>
</template>

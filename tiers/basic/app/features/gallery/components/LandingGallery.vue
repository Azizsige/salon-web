<script setup lang="ts">
import type { PublicGalleryItem } from '../../../../../../shared/types/publicLanding'

defineProps<{
  items: PublicGalleryItem[]
  whatsappNumber?: string
  salonName?: string
}>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)
const selectedItem = ref<PublicGalleryItem | null>(null)
</script>

<template>
  <section id="galeri" ref="sectionRef" :class="revealClass" class="bg-[#171412] py-18 text-[#FAF7F2] sm:py-26">
    <div class="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col gap-4 border-b border-[#2E2824] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div class="space-y-3">
          <div class="flex items-center gap-4">
            <span class="font-serif text-xl italic text-[#D6CFC7]">03</span>
            <span class="h-px w-10 bg-primary-300" aria-hidden="true" />
            <span class="text-xs font-semibold tracking-[0.14em] text-[#D6CFC7] uppercase">
              Lookbook Studio
            </span>
          </div>
          <h2 class="font-serif text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04] font-medium tracking-tight text-white">
            Galeri Hasil Kerja
          </h2>
        </div>
        <p class="max-w-md text-sm leading-relaxed text-[#D6CFC7]">
          Cuplikan potongan, pewarnaan dimensi, dan kilau perawatan rambut. Pilih foto untuk melihat detail sesi.
        </p>
      </div>

      <div v-if="items.length === 0" class="rounded-sm border border-[#2E2824] bg-[#221D1A] p-8 text-sm text-[#D6CFC7]">
        Belum ada foto hasil kerja yang ditampilkan. Unggah foto galeri melalui Panel Admin.
      </div>

      <div v-else class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
        <article
          v-for="(item, idx) in items"
          :key="item.id"
          :class="idx % 2 === 1 ? 'lg:mt-10' : ''"
        >
          <GalleryLookbookCard :item="item" :featured="idx === 0" @select="selectedItem = $event" />
        </article>
      </div>
    </div>

    <GalleryLightboxModal
      :item="selectedItem"
      :whatsapp-number="whatsappNumber"
      :salon-name="salonName"
      @close="selectedItem = null"
    />
  </section>
</template>

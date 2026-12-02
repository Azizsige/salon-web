<script setup lang="ts">
import type { PublicServiceCategory } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{
  categories: PublicServiceCategory[]
  whatsappNumber?: string
  salonName?: string
}>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)
const activeSlug = ref<string>('all')

const visibleCategories = computed(() =>
  activeSlug.value === 'all'
    ? props.categories
    : props.categories.filter(cat => cat.slug === activeSlug.value),
)
</script>

<template>
  <section id="layanan" ref="sectionRef" :class="revealClass" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
      <div class="rounded-sm border border-[#E5DDD2] bg-white p-6 shadow-[0_24px_56px_-28px_rgba(23,20,18,0.12)] sm:p-10 lg:p-14">
        <div class="flex flex-col gap-6 border-b border-[#EAE2D7] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div class="space-y-3">
            <div class="flex items-center gap-4">
              <span class="font-serif text-xl italic text-[#57534E]">02</span>
              <span class="h-px w-10 bg-primary-700" aria-hidden="true" />
              <span class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">
                Menu Perawatan
              </span>
            </div>
            <h2 class="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-tight text-[#171412]">
              Layanan &amp; Daftar Harga
            </h2>
            <p class="max-w-lg text-sm leading-relaxed text-[#57534E]">
              Tarif transparan dalam Rupiah sudah termasuk konsultasi singkat sebelum sesi dimulai.
            </p>
          </div>

          <div
            v-if="categories.length > 1"
            role="group"
            aria-label="Filter kategori layanan"
            class="flex flex-wrap gap-2"
          >
            <button
              type="button"
              :aria-pressed="activeSlug === 'all'"
              class="min-h-11 rounded-sm px-4 text-sm font-medium transition-colors"
              :class="activeSlug === 'all'
                ? 'bg-primary-700 text-white hover:bg-primary-800'
                : 'border border-[#57534E] bg-white text-[#171412] hover:bg-[#FAF7F2]'"
              @click="activeSlug = 'all'"
            >
              Semua
            </button>
            <button
              v-for="cat in categories"
              :key="cat.id"
              type="button"
              :aria-pressed="activeSlug === cat.slug"
              class="min-h-11 rounded-sm px-4 text-sm font-medium transition-colors"
              :class="activeSlug === cat.slug
                ? 'bg-primary-700 text-white hover:bg-primary-800'
                : 'border border-[#57534E] bg-white text-[#171412] hover:bg-[#FAF7F2]'"
              @click="activeSlug = cat.slug"
            >
              {{ cat.name }}
            </button>
          </div>
        </div>

        <div v-if="visibleCategories.length === 0" class="py-12 text-sm text-[#57534E]">
          Daftar layanan belum tersedia. Tambahkan kategori dan layanan melalui Panel Admin.
        </div>

        <div v-else class="mt-10 space-y-12">
          <ServiceCategoryGroup
            v-for="category in visibleCategories"
            :key="category.id"
            :category="category"
            :whatsapp-number="whatsappNumber"
            :salon-name="salonName"
          />
        </div>
      </div>
    </div>
  </section>
</template>

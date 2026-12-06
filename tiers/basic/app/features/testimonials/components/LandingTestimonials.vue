<script setup lang="ts">
import type { PublicTestimonial } from '../../../../../../shared/types/publicLanding'

const props = defineProps<{
  testimonials: PublicTestimonial[]
  instagramUrl: string | null
  salonName: string
}>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)
const igHandle = computed(() => extractInstagramHandle(props.instagramUrl))

function formatShortDate(iso: string | null) {
  if (!iso) return ''
  const parts = iso.split('-')
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
  if (parts.length !== 3) return iso
  return `${Number(parts[2])} ${months[Number(parts[1]) - 1] ?? ''} ${parts[0]}`
}
</script>

<template>
  <section id="testimoni" ref="sectionRef" :class="revealClass" class="border-y border-[#E5DDD2] bg-white py-16 sm:py-24">
    <div class="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
      <div class="space-y-6 lg:col-span-5">
        <div class="flex items-center gap-4">
          <span class="font-serif text-xl italic text-[#57534E]">05</span>
          <span class="h-px w-10 bg-primary-700" aria-hidden="true" />
          <span class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">Ulasan &amp; Sosial</span>
        </div>

        <h2 class="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-tight text-[#171412]">
          Catatan Pelanggan
        </h2>

        <p class="text-sm leading-relaxed text-[#57534E]">
          Kesan kunjungan pelanggan serta pembaruan dokumentasi rambut harian melalui kanal Instagram resmi studio.
        </p>

        <div v-if="instagramUrl" class="space-y-3 rounded-sm border border-[#E5DDD2] bg-[#FAF7F2] p-6">
          <p class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">Instagram Resmi</p>
          <p class="font-serif text-2xl font-medium text-[#171412]">{{ igHandle || salonName }}</p>
          <a :href="instagramUrl" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center rounded-sm bg-[#171412] px-5 text-sm font-medium text-[#FAF7F2] transition-colors hover:bg-primary-700">
            Lihat {{ igHandle || salonName }} di Instagram
          </a>
        </div>
      </div>

      <div class="lg:col-span-7">
        <div v-if="testimonials.length === 0" class="rounded-sm border border-[#E5DDD2] bg-[#FAF7F2] p-8 text-sm text-[#57534E]">
          Belum ada testimoni terverifikasi yang dipublikasikan. Kelola testimoni melalui Panel Admin.
        </div>

        <ul v-else class="divide-y divide-[#EAE2D7] border-t border-b border-[#EAE2D7]">
          <li v-for="item in testimonials" :key="item.id" class="space-y-4 py-8">
            <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
              <div class="flex flex-wrap items-center gap-2">
                <span class="font-semibold tracking-wider text-primary-700 uppercase tabular-nums">
                  Penilaian {{ item.rating }} / 5
                </span>
                <span v-if="item.serviceName" class="rounded-full bg-[#FAF7F2] px-2.5 py-0.5 font-medium text-[#57534E]">
                  {{ item.serviceName }}
                </span>
              </div>
              <div class="flex items-center gap-2">
                <span v-if="item.source">{{ item.source }}</span>
                <span v-if="item.reviewedAt">{{ formatShortDate(item.reviewedAt) }}</span>
                <a v-if="item.sourceUrl" :href="item.sourceUrl" target="_blank" rel="noopener noreferrer" class="font-semibold text-[#9D174D] underline hover:text-[#BE185D]">
                  Lihat ↗
                </a>
              </div>
            </div>
            <blockquote class="font-serif text-xl leading-relaxed text-[#171412] sm:text-2xl">
              "{{ item.content }}"
            </blockquote>
            <p class="text-sm font-medium text-[#57534E]">{{ item.customerName }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

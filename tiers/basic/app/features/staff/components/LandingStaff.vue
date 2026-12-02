<script setup lang="ts">
import type { PublicStaffMember } from '../../../../../../shared/types/publicLanding'

defineProps<{ staff: PublicStaffMember[] }>()

const sectionRef = ref<HTMLElement | null>(null)
const revealClass = useScrollReveal(sectionRef)
</script>

<template>
  <section id="stylist" ref="sectionRef" :class="revealClass" class="py-16 sm:py-24">
    <div class="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-10">
      <div class="flex flex-col gap-4 border-b border-[#DFD7CB] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div class="space-y-3">
          <div class="flex items-center gap-4">
            <span class="font-serif text-xl italic text-[#57534E]">04</span>
            <span class="h-px w-10 bg-primary-700" aria-hidden="true" />
            <span class="text-xs font-semibold tracking-[0.14em] text-[#57534E] uppercase">
              Tim Studio
            </span>
          </div>
          <h2 class="font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-medium tracking-tight text-[#171412]">
            Tim Stylist
          </h2>
        </div>
        <p class="max-w-md text-sm leading-relaxed text-[#57534E]">
          Kenali bidang keahlian masing-masing stylist untuk memilih penanganan yang sesuai kebutuhan rambut Anda.
        </p>
      </div>

      <div v-if="staff.length === 0" class="rounded-sm border border-[#E5DDD2] bg-white p-8 text-sm text-[#57534E]">
        Profil stylist belum ditambahkan. Kelola data tim melalui Panel Admin.
      </div>

      <div v-else class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="member in staff"
          :key="member.id"
          class="flex flex-col"
        >
          <div class="aspect-3/4 w-full overflow-hidden rounded-sm border border-[#DFD7CB] bg-[#EFE9DF]">
            <img
              v-if="member.photoUrl"
              :src="member.photoUrl"
              :alt="`Potret ${member.name}, ${member.roleTitle}`"
              width="900"
              height="1200"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover"
            >
            <div
              v-else
              class="flex h-full w-full flex-col justify-between p-6"
              aria-label="Foto stylist belum diunggah"
            >
              <div class="flex h-full flex-col items-center justify-center rounded-xs border border-[#D8CFC2] px-6 text-center">
                <span class="font-serif text-6xl italic font-normal text-[#44403C]">
                  {{ getNameInitials(member.name) }}
                </span>
                <span class="mt-4 h-px w-8 bg-primary-700" aria-hidden="true" />
                <span class="mt-3 text-xs tracking-wider text-[#57534E] uppercase">
                  Foto tim via Panel Admin
                </span>
              </div>
            </div>
          </div>

          <div class="mt-5 space-y-1.5">
            <p class="text-xs font-semibold tracking-[0.12em] text-primary-700 uppercase">
              {{ member.roleTitle }}
            </p>
            <h3 class="font-serif text-2xl font-medium text-[#171412]">
              {{ member.name }}
            </h3>
            <p v-if="member.bio" class="pt-1 text-sm leading-relaxed text-[#57534E]">
              {{ member.bio }}
            </p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

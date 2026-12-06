<script setup lang="ts">
import type { PublicSiteSettings } from '../../../../shared/types/publicLanding'

const props = defineProps<{ settings: PublicSiteSettings | null }>()

const salonName = computed(() => props.settings?.salonName || 'Web Salon')
const waUrl = computed(() =>
  props.settings?.whatsappNumber
    ? buildWhatsAppUrl(props.settings.whatsappNumber, `Halo ${salonName.value}, saya ingin konsultasi jadwal.`)
    : '',
)
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-[#2E2824] bg-[#171412] text-[#FAF7F2]">
    <div class="mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 sm:pb-16 lg:px-10">
      <div class="grid gap-10 md:grid-cols-12 md:items-start">
        <div class="space-y-3 md:col-span-6">
          <p class="font-serif text-3xl font-medium tracking-tight text-white">
            {{ salonName }}
          </p>
          <p v-if="settings?.address" class="max-w-md text-sm leading-relaxed text-[#D6CFC7]">
            {{ settings.address }}
          </p>
          <p v-if="settings?.openingHoursText" class="text-sm text-[#D6CFC7]">
            {{ settings.openingHoursText }}
          </p>
        </div>

        <nav aria-label="Tautan footer" class="grid grid-cols-2 gap-6 md:col-span-6 md:justify-items-end">
          <ul class="space-y-1 text-sm">
            <li>
              <a href="#layanan" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Layanan &amp; Harga
              </a>
            </li>
            <li>
              <a href="#galeri" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Galeri Hasil Kerja
              </a>
            </li>
            <li>
              <a href="#stylist" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Tim Stylist
              </a>
            </li>
            <li>
              <a href="#booking" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Booking Online
              </a>
            </li>
            <li>
              <a href="#lokasi" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Lokasi &amp; Jam Buka
              </a>
            </li>
          </ul>

          <ul class="space-y-1 text-sm">
            <li v-if="waUrl">
              <a :href="waUrl" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                WhatsApp
              </a>
            </li>
            <li v-if="settings?.instagramUrl">
              <a :href="settings.instagramUrl" target="_blank" rel="noopener noreferrer" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Instagram
              </a>
            </li>
            <li>
              <NuxtLink to="/admin" class="inline-flex min-h-11 items-center text-[#D6CFC7] hover:text-white hover:underline">
                Panel Admin
              </NuxtLink>
            </li>
          </ul>
        </nav>
      </div>

      <div class="mt-12 border-t border-[#2E2824] pt-6 text-xs text-[#D6CFC7]">
        <p>&copy; {{ year }} {{ salonName }}. Konfirmasi jadwal dilakukan melalui kanal WhatsApp resmi studio.</p>
      </div>
    </div>
  </footer>
</template>

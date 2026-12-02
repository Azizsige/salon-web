<script setup lang="ts">
export interface PublicNavItem {
  label: string
  href: string
}

defineProps<{
  open: boolean
  items: PublicNavItem[]
  waUrl: string
}>()

const emit = defineEmits<{ close: [] }>()
</script>

<template>
  <nav
    v-if="open"
    id="public-mobile-nav"
    aria-label="Navigasi seluler"
    class="border-t border-[#E7E5E4] bg-white px-4 py-4 md:hidden"
  >
    <ul class="space-y-1">
      <li v-for="item in items" :key="item.href">
        <a
          :href="item.href"
          class="flex min-h-11 items-center rounded-md px-3 text-base font-medium text-[#1C1917] hover:bg-[#FAF8F5]"
          @click="emit('close')"
        >
          {{ item.label }}
        </a>
      </li>
    </ul>
    <a
      v-if="waUrl"
      :href="waUrl"
      target="_blank"
      rel="noopener noreferrer"
      class="mt-3 flex min-h-11 w-full items-center justify-center rounded-md bg-primary-700 px-4 text-sm font-medium text-white hover:bg-primary-800"
      @click="emit('close')"
    >
      Chat WhatsApp
    </a>
  </nav>
</template>

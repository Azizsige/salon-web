<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
}>()
</script>

<template>
  <UDashboardNavbar
    :ui="{
      root: 'min-h-16 border-b border-[#E7E5E4] bg-white px-4 sm:px-6',
      left: 'min-w-0 gap-2 sm:gap-3',
      right: 'shrink-0 gap-2',
    }"
  >
    <template #toggle="{ sidebarOpen, toggleSidebar }">
      <UButton
        type="button"
        variant="outline"
        color="neutral"
        icon="i-heroicons-bars-3"
        class="min-h-11 border-[#D6D3D1] bg-white text-[#1C1917] lg:hidden"
        :aria-expanded="Boolean(sidebarOpen)"
        aria-label="Buka menu navigasi admin"
        @click="toggleSidebar?.()"
      >
        Menu
      </UButton>
    </template>

    <template #leading>
      <UDashboardSidebarCollapse
        class="hidden min-h-11 min-w-11 text-[#57534E] hover:bg-[#FAF8F5] hover:text-[#1C1917] lg:inline-flex"
        aria-label="Ciutkan atau lebarkan sidebar"
      />
    </template>

    <template #title>
      <div class="min-w-0 py-1">
        <span class="block truncate text-lg font-semibold tracking-tight text-[#1C1917] sm:text-xl">
          {{ title }}
        </span>
        <p v-if="subtitle" class="hidden truncate text-xs text-[#57534E] sm:block">
          {{ subtitle }}
        </p>
      </div>
    </template>

    <template #right>
      <slot name="actions" />
    </template>
  </UDashboardNavbar>
</template>

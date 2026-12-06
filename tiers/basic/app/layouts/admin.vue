<script setup lang="ts">
const sidebarOpen = ref(false)
const shellRef = ref<HTMLElement | null>(null)
useAdminOverlayScrollbars(shellRef)
</script>

<template>
  <div ref="shellRef" class="min-h-dvh">
    <UDashboardGroup class="min-h-dvh bg-[#F7F5F1] text-[#1C1917]">
      <UDashboardSidebar
        v-model:open="sidebarOpen"
        collapsible
        resizable
        :min-size="16"
        :default-size="19"
        :max-size="25"
        mode="slideover"
        :ui="{
          root: 'border-r border-[#E7E2D9] bg-white',
          header: 'border-b border-[#F0EBE3] px-4 py-3.5',
          body: 'px-3 py-4',
          footer: 'border-t border-[#F0EBE3] bg-white p-3',
        }"
      >
        <template #header="{ collapsed }">
          <AdminSidebarHeader :collapsed="collapsed" />
        </template>

        <template #default="{ collapsed }">
          <AdminSidebarNav :collapsed="collapsed" @navigate="sidebarOpen = false" />
        </template>

        <template #footer="{ collapsed }">
          <AdminSidebarFooter :collapsed="collapsed" @navigate="sidebarOpen = false" />
        </template>
      </UDashboardSidebar>

      <slot />
    </UDashboardGroup>
  </div>
</template>

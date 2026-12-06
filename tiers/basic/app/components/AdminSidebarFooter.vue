<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui'

defineProps<{ collapsed?: boolean }>()
const emit = defineEmits<{ navigate: [] }>()

const appConfig = useAppConfig()
const { adminUser, signOut } = useAdminAuth()
const signingOut = ref(false)
const showUpgrade = computed(() => appConfig.salonTier !== 'standard')
const userInitial = computed(() => (adminUser.value?.name?.trim()[0] || 'A').toUpperCase())

async function handleSignOut() {
  signingOut.value = true
  try {
    await signOut()
    await navigateTo('/admin/login', { replace: true })
  } finally {
    signingOut.value = false
  }
}

const profileMenu = computed<DropdownMenuItem[][]>(() => [
  [
    { label: 'Pengaturan Situs', icon: 'i-lucide-settings', to: '/admin/settings', onSelect: () => emit('navigate') },
    { label: 'Lihat Halaman Salon', icon: 'i-lucide-external-link', to: '/', target: '_blank' },
  ],
  [{ label: 'Keluar', icon: 'i-lucide-log-out', color: 'error', onSelect: handleSignOut }],
])
</script>

<template>
  <div class="w-full space-y-2.5">
    <UTooltip v-if="showUpgrade" text="Upgrade Paket" :disabled="!collapsed" :content="{ side: 'right' }">
      <NuxtLink
        to="/admin/upgrade"
        aria-label="Upgrade Paket"
        class="group flex items-center gap-3 rounded-xl border border-[#FBCFE8] bg-gradient-to-r from-[#FDF2F8] to-[#FCE7F3] px-3 py-2.5 transition-colors hover:border-[#F9A8D4]"
        :class="collapsed ? 'justify-center px-2' : ''"
        @click="emit('navigate')"
      >
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/90 text-[#BE185D]">
          <UIcon name="i-lucide-rocket" aria-hidden="true" class="h-4 w-4" />
        </span>
        <div v-if="!collapsed" class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold text-[#9D174D]">Upgrade Paket</p>
          <p class="mt-0.5 text-xs leading-4 text-[#57534E]">Nikmati fitur lebih lengkap</p>
        </div>
        <UIcon v-if="!collapsed" name="i-lucide-chevron-right" aria-hidden="true" class="h-4 w-4 shrink-0 text-[#BE185D]" />
      </NuxtLink>
    </UTooltip>

    <UTooltip text="Lihat halaman salon" :disabled="!collapsed" :content="{ side: 'right' }">
      <NuxtLink
        to="/"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Lihat halaman publik salon"
        class="flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-[#57534E] transition-colors hover:bg-[#FAF8F4] hover:text-[#1C1917]"
        :class="collapsed ? 'justify-center px-2' : ''"
      >
        <UIcon name="i-lucide-external-link" aria-hidden="true" class="h-[18px] w-[18px] shrink-0" />
        <span v-if="!collapsed" class="truncate">Lihat Halaman Salon</span>
      </NuxtLink>
    </UTooltip>

    <UDropdownMenu v-if="!collapsed && adminUser" :items="profileMenu" :content="{ align: 'start', side: 'top' }">
      <button type="button" class="flex w-full items-center gap-3 rounded-xl bg-[#F7F5F1] px-3 py-2.5 text-left transition-colors hover:bg-[#EFECE6]" aria-label="Menu akun admin">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#E7E2D9] text-sm font-semibold text-[#1C1917]">{{ userInitial }}</span>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-semibold text-[#1C1917]">{{ adminUser.name }}</p>
          <p class="truncate text-xs text-[#57534E]">{{ adminUser.email }}</p>
        </div>
        <UIcon name="i-lucide-chevron-down" aria-hidden="true" class="h-4 w-4 shrink-0 text-[#57534E]" />
      </button>
    </UDropdownMenu>

    <UTooltip text="Keluar dari panel admin" :disabled="!collapsed" :content="{ side: 'right' }">
      <UButton
        type="button"
        variant="outline"
        color="neutral"
        :loading="signingOut"
        :block="!collapsed"
        :square="collapsed"
        icon="i-lucide-log-out"
        class="min-h-11 rounded-xl border-[#E7E2D9] text-sm font-medium text-[#1C1917] hover:bg-[#FAF8F4]"
        aria-label="Keluar dari panel admin"
        @click="handleSignOut"
      >
        <span v-if="!collapsed">Keluar</span>
      </UButton>
    </UTooltip>
  </div>
</template>

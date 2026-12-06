<script setup lang="ts">
import { useAdminSettings } from '../../features/settings/composables/useAdminSettings'
import { computeProfileProgress, emptySettingsForm, SETTINGS_TABS, toFormState, validateSettingsForm, type SettingsFormState, type SettingsTabKey } from '../../features/settings/utils/settingsForm'

definePageMeta({ layout: 'admin' })
useHead({ title: 'Pengaturan Situs | Panel Admin Salon' })

const runtimeConfig = useRuntimeConfig()
const { settings, loading, error, refresh, saveSettings } = useAdminSettings()
const activeTab = ref<SettingsTabKey>('umum')
const saving = ref(false)
const errors = ref<Record<string, string>>({})
const errorTabs = ref<Set<SettingsTabKey>>(new Set())
const state = ref<SettingsFormState>(emptySettingsForm())
const savedSnapshot = ref('')

const siteHost = computed(() => { try { return new URL(runtimeConfig.public.siteUrl || 'http://localhost:3000').host } catch { return 'salon.local' } })
const dirty = computed(() => Boolean(savedSnapshot.value) && JSON.stringify(state.value) !== savedSnapshot.value)
const progress = computed(() => computeProfileProgress(state.value))

watch(settings, (val) => {
  if (!val) return
  const next = toFormState(val)
  state.value = next
  savedSnapshot.value = JSON.stringify(next)
  errors.value = {}
  errorTabs.value = new Set()
}, { immediate: true })

function jumpToField(tab: SettingsTabKey, key: keyof SettingsFormState) {
  activeTab.value = tab
  nextTick(() => { const el = document.getElementById(`sf-${key}`); (el?.matches('input,textarea,select') ? el : el?.querySelector<HTMLElement>('input,textarea,select'))?.focus() })
}

async function onSave() {
  const res = validateSettingsForm(state.value)
  errors.value = res.errors
  errorTabs.value = res.errorTabs
  if (!res.ok) { const first = [...res.errorTabs][0]; if (first && !res.errorTabs.has(activeTab.value)) activeTab.value = first; return }
  saving.value = true
  await saveSettings(res.data)
  saving.value = false
}

const onRevert = () => { if (!settings.value) return; state.value = toFormState(settings.value); errors.value = {}; errorTabs.value = new Set() }

onMounted(() => {
  refresh()
  const onKey = (e: KeyboardEvent) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); if (dirty.value && !saving.value) onSave() } }
  const onUnload = (e: BeforeUnloadEvent) => { if (dirty.value) { e.preventDefault(); e.returnValue = '' } }
  window.addEventListener('keydown', onKey)
  window.addEventListener('beforeunload', onUnload)
  onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); window.removeEventListener('beforeunload', onUnload) })
})
</script>

<template>
  <UDashboardPanel id="admin-settings" :ui="{ body: 'p-4 pb-28 sm:p-6 sm:pb-28' }">
    <template #header>
      <AdminPageHeader title="Pengaturan situs" subtitle="Atur identitas, kontak, dan tampilan halaman publik salon. Pratinjau di kanan ikut berubah saat Anda mengetik.">
        <template #actions>
          <UButton to="/" target="_blank" variant="outline" color="neutral" icon="i-heroicons-arrow-top-right-on-square" class="min-h-11 rounded-xl border-[#E7E2D9] bg-white px-4 text-sm font-semibold text-[#1C1917] hover:bg-[#F7F5F1]">Lihat halaman salon</UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-6xl space-y-5">
        <AdminDataState :loading="loading" :error="error" :empty="false" loading-label="Memuat pengaturan situs salon..." empty-title="" empty-description="" @retry="refresh">
          <AdminSettingsProgress :percent="progress.percent" :missing="progress.missing" @jump="jumpToField" />
          <div class="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
            <div class="w-full min-w-0 xl:col-span-7">
              <div role="tablist" aria-label="Kategori pengaturan situs" class="flex overflow-x-auto overflow-y-hidden border-b border-[#E7E2D9]">
                <button v-for="t in SETTINGS_TABS" :key="t.key" type="button" role="tab" :aria-selected="activeTab === t.key" class="relative min-h-11 whitespace-nowrap border-b-2 px-4 text-sm font-semibold transition-colors" :class="activeTab === t.key ? 'border-[#BE185D] text-[#BE185D]' : 'border-transparent text-[#57534E] hover:text-[#1C1917]'" @click="activeTab = t.key">
                  {{ t.label }}
                  <span v-if="errorTabs.has(t.key)" class="absolute right-1.5 top-2.5 h-2 w-2 rounded-full bg-[#DC2626]" aria-label="Ada kolom yang perlu diperbaiki" />
                </button>
              </div>
              <div class="mt-5">
                <AdminSettingsGeneralTab v-if="activeTab === 'umum'" v-model="state" :errors="errors" />
                <AdminSettingsContactTab v-else-if="activeTab === 'kontak'" v-model="state" :errors="errors" />
                <AdminSettingsLocationTab v-else-if="activeTab === 'lokasi'" v-model="state" :errors="errors" />
                <AdminSettingsAppearanceSeoTab v-else v-model="state" :active-tab="activeTab" :site-host="siteHost" />
              </div>
            </div>
            <AdminSettingsPreview class="xl:col-span-5" :state="state" :active-tab="activeTab" :site-host="siteHost" />
          </div>
        </AdminDataState>
      </div>
      <AdminSettingsSaveBar :visible="dirty" :saving="saving" @revert="onRevert" @save="onSave" />
    </template>
  </UDashboardPanel>
</template>

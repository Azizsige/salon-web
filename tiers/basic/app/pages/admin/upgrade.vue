<script setup lang="ts">
import { useAdminSettings } from '../../features/settings/composables/useAdminSettings'
import { useUpgradeCatalog } from '../../features/upgrade/composables/useUpgradeCatalog'

definePageMeta({ layout: 'admin' })

const appConfig = useAppConfig()
const route = useRoute()
const { features } = useUpgradeCatalog()
const { settings, refresh: loadSettings } = useAdminSettings()
const requestOpen = ref(false)

onMounted(() => { loadSettings() })

const isStandard = computed(() => appConfig.salonTier === 'standard')
const featureParam = computed(() => (typeof route.query.feature === 'string' ? route.query.feature : ''))
const selectedFeature = computed(() => features.value.find(f => f.key === featureParam.value) ?? null)
const relatedFeatures = computed(() => features.value.filter(f => f.key !== selectedFeature.value?.key))

useHead({ title: () => `${selectedFeature.value?.pageTitle || 'Upgrade Paket'} | Panel Admin Salon` })
</script>

<template>
  <UDashboardPanel id="admin-upgrade" :ui="{ body: 'p-4 sm:p-6 lg:p-8' }">
    <template #header>
      <AdminPageHeader
        :title="selectedFeature ? selectedFeature.pageTitle : 'Upgrade Paket'"
        :subtitle="selectedFeature ? 'Fitur Paket Standard' : 'Temukan paket yang sesuai dengan kebutuhan salon Anda.'"
      >
        <template #actions>
          <span v-if="selectedFeature && !isStandard" class="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-3 py-2 text-xs font-semibold text-[#92400E]">
            <UIcon name="i-lucide-lock" aria-hidden="true" class="h-3.5 w-3.5" />
            <span class="hidden sm:inline">Terkunci di Paket Basic</span>
            <span class="sm:hidden">Terkunci</span>
          </span>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto max-w-[1280px] space-y-6">
        <template v-if="selectedFeature && !isStandard">
          <UpgradeFeatureCard :feature="selectedFeature" @learn-upgrade="navigateTo('/admin/upgrade')" />

          <section v-if="relatedFeatures.length > 0" class="rounded-2xl border border-[#E7E2D9] bg-white p-5 sm:p-6">
            <div class="mb-4 flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
              <div>
                <h3 class="font-semibold text-[#1C1917]">Fitur lain di Paket Standard</h3>
                <p class="mt-1 text-xs text-[#57534E]">Fitur tambahan untuk membantu operasional salon.</p>
              </div>
              <span class="text-xs font-semibold text-[#57534E]">{{ relatedFeatures.length }} fitur lainnya</span>
            </div>

            <div class="grid gap-3 md:grid-cols-3">
              <NuxtLink v-for="item in relatedFeatures" :key="item.key" :to="{ path: '/admin/upgrade', query: { feature: item.key } }" class="group flex gap-3 rounded-xl border border-[#E7E2D9] bg-white p-4 transition-colors hover:border-[#F9A8D4] hover:bg-[#FDF2F8]/40">
                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FDF2F8] text-[#BE185D]">
                  <UIcon :name="item.icon" aria-hidden="true" class="h-5 w-5" />
                </span>
                <div class="min-w-0">
                  <h4 class="text-sm font-semibold text-[#1C1917] group-hover:text-[#9D174D]">{{ item.pageTitle }}</h4>
                  <p class="mt-1 text-xs leading-5 text-[#57534E]">{{ item.shortSummary }}</p>
                </div>
              </NuxtLink>
            </div>
          </section>
        </template>

        <template v-else>
          <UpgradeCurrentPlanCard :is-standard="isStandard" />
          <UpgradeRecommendedCard v-if="!isStandard" @request="requestOpen = true" />
          <div class="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
            <UpgradeComparisonTable />
            <UpgradeFaqSection @contact="requestOpen = true" />
          </div>
        </template>
      </div>

      <UpgradeRequestModal v-model:open="requestOpen" :default-salon-name="settings?.salonName" />
    </template>
  </UDashboardPanel>
</template>

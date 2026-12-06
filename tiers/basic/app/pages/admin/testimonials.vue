<script setup lang="ts">
import type { TestimonialInput } from '../../../../../shared/schemas/adminContent'
import type { AdminTestimonial } from '../../../../../shared/types/admin'
import { moveOrderIds } from '../../features/services/composables/useCatalogFilters'
import type { TestimonialSortKey, TestimonialStatusKey } from '../../features/testimonials/components/AdminTestimonialsToolbar.vue'
import { useAdminTestimonials } from '../../features/testimonials/composables/useAdminTestimonials'

definePageMeta({ layout: 'admin' })
useHead({ title: 'Testimoni | Panel Admin Salon' })

const { items, services, pagination, counts, summary, loading, error, loadServices, fetchList, saveTestimonial, deleteTestimonial, reorderTestimonials } = useAdminTestimonials()
const search = ref('')
const debouncedSearch = refDebounced(search, 300)
const rating = ref('all')
const source = ref('all')
const status = ref<TestimonialStatusKey>('all')
const sortBy = ref<TestimonialSortKey>('urut')
const page = ref(1)
const limit = ref(10)

onMounted(() => { loadServices() })
watch([debouncedSearch, rating, source, status, sortBy, limit], () => { page.value = 1 })

const query = computed(() => ({ page: page.value, limit: limit.value, search: debouncedSearch.value.trim(), rating: rating.value, source: source.value, status: status.value, sort: sortBy.value }))
const hasFilter = computed(() => Boolean(debouncedSearch.value.trim()) || rating.value !== 'all' || source.value !== 'all' || status.value !== 'all')
const canReorder = computed(() => sortBy.value === 'urut' && !hasFilter.value)
const reload = () => fetchList(query.value)
watch(query, () => { reload() }, { immediate: true })

const modalOpen = ref(false)
const editing = ref<AdminTestimonial | null>(null)
const saving = ref(false)
const deleting = ref(false)
const deleteTarget = ref<AdminTestimonial | null>(null)
const deleteModalOpen = computed({ get: () => deleteTarget.value !== null, set: (v) => { if (!v) deleteTarget.value = null } })
const openCreate = () => { editing.value = null; modalOpen.value = true }
const openEdit = (item: AdminTestimonial) => { editing.value = item; modalOpen.value = true }
const toPayload = (t: AdminTestimonial, patch: Partial<TestimonialInput>): TestimonialInput => ({
  customerName: t.customerName, rating: t.rating, content: t.content, source: t.source, sourceUrl: t.sourceUrl, reviewedAt: t.reviewedAt, serviceId: t.serviceId, sortOrder: t.sortOrder, isActive: t.isActive, isFeatured: t.isFeatured, ...patch,
})

async function onSave(payload: TestimonialInput, id?: string) {
  saving.value = true
  const res = await saveTestimonial(payload, id)
  saving.value = false
  if (!res.error) { modalOpen.value = false; await reload() }
}

const onPatch = async (t: AdminTestimonial, patch: Partial<TestimonialInput>) => { if (!(await saveTestimonial(toPayload(t, patch), t.id)).error) await reload() }

async function onConfirmDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  const res = await deleteTestimonial(deleteTarget.value.id)
  deleting.value = false
  if (!res.error) { deleteTarget.value = null; await reload() }
}

const onMove = async (from: number, to: number) => {
  if ((await reorderTestimonials(moveOrderIds(items.value, from, to), (page.value - 1) * limit.value)).error) await reload()
}
</script>

<template>
  <UDashboardPanel id="admin-testimonials" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader title="Testimoni pelanggan" subtitle="Tampilkan ulasan asli dari Google Maps, Instagram, atau WhatsApp di halaman salon.">
        <template #actions>
          <div class="flex flex-wrap items-center gap-3 sm:gap-4">
            <div class="text-right">
              <p class="text-xs text-[#57534E]">Rata-rata rating</p>
              <p v-if="summary.realCount > 0 && summary.avgRating !== null" class="text-sm font-semibold tabular-nums text-[#1C1917]">{{ summary.avgRating.toFixed(1).replace('.', ',') }} <span class="font-normal text-[#57534E]">dari {{ summary.realCount }} ulasan</span></p>
              <p v-else class="text-sm font-semibold text-[#1C1917]">Belum ada ulasan</p>
            </div>
            <UButton type="button" color="primary" icon="i-heroicons-plus" class="min-h-11 rounded-xl bg-[#BE185D] px-4 text-white hover:bg-[#9D174D]" @click="openCreate">Tambah testimoni</UButton>
          </div>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-6xl space-y-4">
        <div v-if="summary.demoCount > 0" role="status" class="flex flex-wrap items-start gap-3 rounded-xl border border-[#FDE68A] bg-[#FFFBEB] px-4 py-3 text-sm text-[#92400E]">
          <UIcon name="i-heroicons-exclamation-triangle" aria-hidden="true" class="mt-0.5 h-5 w-5 shrink-0" />
          <p class="min-w-0 flex-1"><strong class="font-semibold">Masih ada {{ summary.demoCount }} testimoni contoh.</strong> Testimoni contoh otomatis disembunyikan dari halaman publik. Ganti dengan ulasan asli sebelum situs dipublikasikan.</p>
          <button type="button" class="shrink-0 font-semibold underline hover:text-[#78350F]" @click="source = 'demo'">Lihat contoh</button>
        </div>

        <AdminTestimonialsToolbar v-model:search="search" v-model:rating="rating" v-model:source="source" v-model:status="status" v-model:sort-by="sortBy" :counts="counts" />
        <AdminDataState :loading="loading" :error="error" :empty="items.length === 0" loading-label="Memuat ulasan pelanggan..." :empty-title="hasFilter ? 'Tidak ada testimoni yang cocok' : 'Belum ada testimoni'" :empty-description="hasFilter ? 'Coba ubah filter status, pencarian, rating, atau sumber.' : 'Tambahkan ulasan asli pelanggan agar pengunjung yakin sebelum reservasi.'" :empty-action-label="hasFilter ? undefined : 'Tambah testimoni'" @retry="reload" @create="openCreate">
          <AdminTestimonialsTable :items="items" :can-reorder="canReorder" :featured-count="summary.featuredCount" :max-featured="summary.maxFeatured" @edit="openEdit" @toggle-active="(t) => onPatch(t, { isActive: !t.isActive })" @toggle-featured="(t) => onPatch(t, { isFeatured: !t.isFeatured })" @move="onMove" @delete="(t) => { deleteTarget = t }" />
          <AdminPaginationBar :pagination="pagination" item-label="testimoni" @update:page="(p) => { page = p }" @update:limit="(l) => { limit = l }" />
        </AdminDataState>
      </div>
      <AdminTestimonialModal v-model:open="modalOpen" :item="editing" :services="services" :saving="saving" @save="onSave" />
      <AdminTestimonialDeleteModal v-model:open="deleteModalOpen" :customer-name="deleteTarget?.customerName ?? ''" :busy="deleting" @confirm="onConfirmDelete" />
    </template>
  </UDashboardPanel>
</template>

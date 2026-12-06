<script setup lang="ts">
import type { ServiceCategoryInput, ServiceInput } from '../../../../../shared/schemas/adminCatalog'
import type { AdminCategory, AdminService } from '../../../../../shared/types/admin'
import { useAdminCatalog } from '../../features/services/composables/useAdminCatalog'
import { moveOrderIds, useCatalogQueryState } from '../../features/services/composables/useCatalogFilters'

definePageMeta({ layout: 'admin' })
useHead({ title: 'Layanan & Kategori | Panel Admin Salon' })

const catalog = useAdminCatalog()
const qs = useCatalogQueryState()
const loadCurrent = () => qs.activeTab.value === 'services' ? catalog.fetchServices(qs.serviceQuery.value) : catalog.fetchCategories(qs.categoryQuery.value)
watch([qs.activeTab, qs.serviceQuery, qs.categoryQuery], () => { loadCurrent() }, { immediate: true })

const saving = ref(false)
const deleting = ref(false)
const serviceModalOpen = ref(false)
const editingService = ref<AdminService | null>(null)
const categoryModalOpen = ref(false)
const editingCategory = ref<AdminCategory | null>(null)
const deleteTarget = ref<{ kind: 'service', item: AdminService } | { kind: 'category', item: AdminCategory } | null>(null)
const deleteModalOpen = computed({ get: () => deleteTarget.value !== null, set: (v) => { if (!v) deleteTarget.value = null } })
const pageOffset = computed(() => (qs.page.value - 1) * qs.limit.value)

const openCreate = () => qs.activeTab.value === 'services' ? ((editingService.value = null), (serviceModalOpen.value = true)) : ((editingCategory.value = null), (categoryModalOpen.value = true))

async function onSaveService(payload: ServiceInput, id?: string) { saving.value = true; const r = await catalog.saveService(payload, id); saving.value = false; if (!r.error) { serviceModalOpen.value = false; await loadCurrent() } }
async function onSaveCategory(payload: ServiceCategoryInput, id?: string) { saving.value = true; const r = await catalog.saveCategory(payload, id); saving.value = false; if (!r.error) { categoryModalOpen.value = false; await loadCurrent() } }
async function onToggleService(s: AdminService) { if (!(await catalog.saveService({ ...s, isActive: !s.isActive }, s.id)).error) await loadCurrent() }
async function onToggleCategory(c: AdminCategory) { if (!(await catalog.saveCategory({ name: c.name, slug: c.slug, sortOrder: c.sortOrder, isActive: !c.isActive }, c.id)).error) await loadCurrent() }

async function onDeactivateTarget() {
  if (!deleteTarget.value) return
  deleting.value = true
  const t = deleteTarget.value
  const r = t.kind === 'service' ? await catalog.saveService({ ...t.item, isActive: false }, t.item.id) : await catalog.saveCategory({ name: t.item.name, slug: t.item.slug, sortOrder: t.item.sortOrder, isActive: false }, t.item.id)
  deleting.value = false
  if (!r.error) { deleteTarget.value = null; await loadCurrent() }
}

async function onConfirmDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  const t = deleteTarget.value
  const r = t.kind === 'service' ? await catalog.deleteService(t.item.id) : await catalog.deleteCategory(t.item.id)
  deleting.value = false
  if (!r.error) { deleteTarget.value = null; await loadCurrent() }
}

const onReorderServices = async (from: number, to: number) => { if ((await catalog.reorderServices(moveOrderIds(catalog.services.value, from, to), pageOffset.value)).error) await loadCurrent() }
const onReorderCategories = async (from: number, to: number) => { if ((await catalog.reorderCategories(moveOrderIds(catalog.categories.value, from, to), pageOffset.value)).error) await loadCurrent() }
</script>

<template>
  <UDashboardPanel id="admin-services" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader title="Layanan & Kategori" subtitle="Atur menu perawatan, harga, dan urutan tampil di halaman salon.">
        <template #actions>
          <UButton type="button" color="primary" icon="i-heroicons-plus" class="min-h-11 rounded-xl bg-[#BE185D] px-4 text-white hover:bg-[#9D174D]" :disabled="qs.activeTab.value === 'services' && catalog.allCategories.value.length === 0" @click="openCreate">
            {{ qs.activeTab.value === 'services' ? 'Tambah layanan' : 'Tambah kategori' }}
          </UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-6xl space-y-4">
        <AdminCatalogToolbar v-model:active-tab="qs.activeTab.value" v-model:search="qs.search.value" v-model:selected-category="qs.selectedCategory.value" v-model:status="qs.status.value" v-model:sort-by="qs.sortBy.value" :service-total="catalog.serviceTotalAll.value" :category-total="catalog.categoryTotalAll.value" :categories="catalog.allCategories.value" />

        <AdminDataState v-if="qs.activeTab.value === 'services'" :loading="catalog.loading.value" :error="catalog.error.value" :empty="catalog.services.value.length === 0" loading-label="Memuat daftar layanan salon..." :empty-title="qs.hasActiveFilter.value ? 'Tidak ada layanan yang cocok' : 'Belum ada layanan terdaftar'" :empty-description="qs.hasActiveFilter.value ? 'Coba ubah kata kunci pencarian, kategori, atau filter status.' : 'Tambahkan layanan pertama agar tampil di halaman publik salon.'" :empty-action-label="qs.hasActiveFilter.value ? undefined : 'Tambah layanan'" @retry="loadCurrent" @create="openCreate">
          <AdminServicesTable :items="catalog.services.value" :can-reorder="qs.canReorder.value" @edit="(s) => { editingService = s; serviceModalOpen = true }" @delete="(s) => { deleteTarget = { kind: 'service', item: s } }" @toggle-active="onToggleService" @move="onReorderServices" />
          <AdminPaginationBar :pagination="catalog.servicePagination.value" item-label="layanan" @update:page="(p) => { qs.page.value = p }" @update:limit="(l) => { qs.limit.value = l }" />
        </AdminDataState>

        <AdminDataState v-else :loading="catalog.loading.value" :error="catalog.error.value" :empty="catalog.categories.value.length === 0" loading-label="Memuat kategori layanan..." :empty-title="qs.hasActiveFilter.value ? 'Tidak ada kategori yang cocok' : 'Belum ada kategori layanan'" :empty-description="qs.hasActiveFilter.value ? 'Coba kata kunci atau filter status yang lain.' : 'Kategori mengelompokkan layanan di halaman publik.'" :empty-action-label="qs.hasActiveFilter.value ? undefined : 'Tambah kategori'" @retry="loadCurrent" @create="openCreate">
          <AdminCategoriesTable :items="catalog.categories.value" :can-reorder="qs.canReorder.value" @edit="(c) => { editingCategory = c; categoryModalOpen = true }" @delete="(c) => { deleteTarget = { kind: 'category', item: c } }" @toggle-active="onToggleCategory" @move="onReorderCategories" />
          <AdminPaginationBar :pagination="catalog.categoryPagination.value" item-label="kategori" @update:page="(p) => { qs.page.value = p }" @update:limit="(l) => { qs.limit.value = l }" />
        </AdminDataState>
      </div>

      <AdminServiceModal v-model:open="serviceModalOpen" :item="editingService" :categories="catalog.allCategories.value" :saving="saving" @save="onSaveService" />
      <AdminCategoryModal v-model:open="categoryModalOpen" :item="editingCategory" :saving="saving" @save="onSaveCategory" />
      <AdminCatalogDeleteModal v-model:open="deleteModalOpen" :kind="deleteTarget?.kind ?? 'service'" :name="deleteTarget?.item.name ?? ''" :is-active="deleteTarget?.item.isActive ?? false" :usage-count="deleteTarget ? (deleteTarget.kind === 'service' ? deleteTarget.item.bookingCount : deleteTarget.item.serviceCount) : 0" :busy="deleting" @deactivate="onDeactivateTarget" @confirm-delete="onConfirmDelete" />
    </template>
  </UDashboardPanel>
</template>

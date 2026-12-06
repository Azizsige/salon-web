<script setup lang="ts">
import type { StaffInput } from '../../../../../shared/schemas/adminCatalog'
import type { AdminStaff } from '../../../../../shared/types/admin'
import { moveOrderIds } from '../../features/services/composables/useCatalogFilters'
import type { StaffSortKey, StaffStatusKey } from '../../features/staff/components/AdminStaffToolbar.vue'
import { useAdminStaff } from '../../features/staff/composables/useAdminStaff'

definePageMeta({ layout: 'admin' })
useHead({ title: 'Stylist | Panel Admin Salon' })

const { items, pagination, loading, error, fetchList, saveStaff, deleteStaff, reorderStaff } = useAdminStaff()

const search = ref('')
const debouncedSearch = refDebounced(search, 300)
const status = ref<StaffStatusKey>('all')
const sortBy = ref<StaffSortKey>('urut')
const page = ref(1)
const limit = ref(10)

watch([debouncedSearch, status, sortBy, limit], () => { page.value = 1 })

const query = computed(() => ({ page: page.value, limit: limit.value, search: debouncedSearch.value.trim(), status: status.value, sort: sortBy.value }))
const hasFilter = computed(() => Boolean(debouncedSearch.value.trim()) || status.value !== 'all')
const canReorder = computed(() => sortBy.value === 'urut' && !hasFilter.value)
const pageOffset = computed(() => (page.value - 1) * limit.value)
const reload = () => fetchList(query.value)
watch(query, () => { reload() }, { immediate: true })

const modalOpen = ref(false)
const editing = ref<AdminStaff | null>(null)
const saving = ref(false)
const deleting = ref(false)
const deleteTarget = ref<AdminStaff | null>(null)
const deleteModalOpen = computed({ get: () => deleteTarget.value !== null, set: (v) => { if (!v) deleteTarget.value = null } })

const openCreate = () => { editing.value = null; modalOpen.value = true }
const openEdit = (item: AdminStaff) => { editing.value = item; modalOpen.value = true }

async function onSave(payload: StaffInput, id?: string) {
  saving.value = true
  const res = await saveStaff(payload, id)
  saving.value = false
  if (!res.error) { modalOpen.value = false; await reload() }
}

async function onToggle(m: AdminStaff) {
  const res = await saveStaff({ name: m.name, roleTitle: m.roleTitle, bio: m.bio, photoObjectKey: m.photoObjectKey, sortOrder: m.sortOrder, isActive: !m.isActive }, m.id)
  if (!res.error) await reload()
}

async function onDeactivateTarget() {
  if (!deleteTarget.value) return
  deleting.value = true
  const m = deleteTarget.value
  const res = await saveStaff({ name: m.name, roleTitle: m.roleTitle, bio: m.bio, photoObjectKey: m.photoObjectKey, sortOrder: m.sortOrder, isActive: false }, m.id)
  deleting.value = false
  if (!res.error) { deleteTarget.value = null; await reload() }
}

async function onConfirmDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  const res = await deleteStaff(deleteTarget.value.id)
  deleting.value = false
  if (!res.error) { deleteTarget.value = null; await reload() }
}

const onMove = async (from: number, to: number) => {
  if ((await reorderStaff(moveOrderIds(items.value, from, to), pageOffset.value)).error) await reload()
}
</script>

<template>
  <UDashboardPanel id="admin-staff" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader title="Stylist" subtitle="Atur profil tim stylist yang tampil di halaman publik salon.">
        <template #actions>
          <UButton type="button" color="primary" icon="i-heroicons-plus" class="min-h-11 rounded-xl bg-[#BE185D] px-4 text-white hover:bg-[#9D174D]" @click="openCreate">
            Tambah stylist
          </UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-6xl space-y-4">
        <AdminStaffToolbar v-model:search="search" v-model:status="status" v-model:sort-by="sortBy" />

        <AdminDataState :loading="loading" :error="error" :empty="items.length === 0" loading-label="Memuat profil stylist..." :empty-title="hasFilter ? 'Tidak ada stylist yang cocok' : 'Belum ada stylist terdaftar'" :empty-description="hasFilter ? 'Coba ubah kata kunci pencarian atau filter status.' : 'Tambahkan profil stylist beserta keahliannya agar pengunjung mengenal tim salon.'" :empty-action-label="hasFilter ? undefined : 'Tambah stylist'" @retry="reload" @create="openCreate">
          <AdminStaffList :items="items" :can-reorder="canReorder" :show-add-card="!hasFilter && page === 1" @create="openCreate" @edit="openEdit" @delete="(m) => { deleteTarget = m }" @toggle-active="onToggle" @move="onMove" />
          <AdminPaginationBar :pagination="pagination" item-label="stylist" @update:page="(p) => { page = p }" @update:limit="(l) => { limit = l }" />
        </AdminDataState>
      </div>

      <AdminStaffModal v-model:open="modalOpen" :item="editing" :saving="saving" @save="onSave" />
      <AdminStaffDeleteModal v-model:open="deleteModalOpen" :name="deleteTarget?.name ?? ''" :is-active="deleteTarget?.isActive ?? false" :gallery-count="deleteTarget?.galleryCount ?? 0" :busy="deleting" @deactivate="onDeactivateTarget" @confirm-delete="onConfirmDelete" />
    </template>
  </UDashboardPanel>
</template>

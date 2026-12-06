<script setup lang="ts">
import type { GalleryItemInput } from '../../../../../shared/schemas/adminContent'
import type { AdminGalleryItem } from '../../../../../shared/types/admin'
import type { GalleryStatusKey } from '../../features/gallery/components/AdminGalleryToolbar.vue'
import { useAdminGallery } from '../../features/gallery/composables/useAdminGallery'
import { moveOrderIds } from '../../features/services/composables/useCatalogFilters'

definePageMeta({ layout: 'admin' })
useHead({ title: 'Galeri | Panel Admin Salon' })

const { items, services, staffList, pagination, counts, loading, error, loadOptions, fetchList, saveItem, deleteItem, reorderItems } = useAdminGallery()

const status = ref<GalleryStatusKey>('all')
const serviceId = ref('all')
const staffId = ref('all')
const page = ref(1)
const limit = ref(20)

onMounted(() => { loadOptions() })
watch([status, serviceId, staffId, limit], () => { page.value = 1 })

const query = computed(() => ({ page: page.value, limit: limit.value, status: status.value, serviceId: serviceId.value, staffId: staffId.value }))
const hasFilter = computed(() => status.value !== 'all' || serviceId.value !== 'all' || staffId.value !== 'all')
const canReorder = computed(() => !hasFilter.value)
const pageOffset = computed(() => (page.value - 1) * limit.value)
const reload = () => fetchList(query.value)
watch(query, () => { reload() }, { immediate: true })

const modalOpen = ref(false)
const editing = ref<AdminGalleryItem | null>(null)
const saving = ref(false)
const deleting = ref(false)
const deleteTarget = ref<AdminGalleryItem | null>(null)
const deleteModalOpen = computed({ get: () => deleteTarget.value !== null, set: (v) => { if (!v) deleteTarget.value = null } })

const openCreate = () => { editing.value = null; modalOpen.value = true }
const openEdit = (item: AdminGalleryItem) => { editing.value = item; modalOpen.value = true }

async function onSave(payload: GalleryItemInput, id?: string) {
  saving.value = true
  const res = await saveItem(payload, id)
  saving.value = false
  if (!res.error) { modalOpen.value = false; await reload() }
}

async function onToggle(item: AdminGalleryItem) {
  const res = await saveItem({ objectKey: item.objectKey, caption: item.caption, serviceId: item.serviceId, staffId: item.staffId, sortOrder: item.sortOrder, isActive: !item.isActive }, item.id)
  if (!res.error) await reload()
}

async function onConfirmDelete() {
  if (!deleteTarget.value) return
  deleting.value = true
  const res = await deleteItem(deleteTarget.value.id)
  deleting.value = false
  if (!res.error) { deleteTarget.value = null; await reload() }
}

const onMove = async (from: number, to: number) => {
  if ((await reorderItems(moveOrderIds(items.value, from, to), pageOffset.value)).error) await reload()
}
</script>

<template>
  <UDashboardPanel id="admin-gallery" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader title="Galeri" subtitle="Foto hasil kerja salon. Urutan di sini adalah urutan tampil di halaman salon.">
        <template #actions>
          <UButton type="button" color="primary" icon="i-heroicons-plus" class="min-h-11 rounded-xl bg-[#BE185D] px-4 text-white hover:bg-[#9D174D]" @click="openCreate">
            Unggah foto
          </UButton>
        </template>
      </AdminPageHeader>
    </template>

    <template #body>
      <div class="mx-auto w-full max-w-6xl space-y-4">
        <AdminGalleryToolbar v-model:status="status" v-model:service-id="serviceId" v-model:staff-id="staffId" :counts="counts" :services="services" :staff-list="staffList" />

        <AdminDataState :loading="loading" :error="error" :empty="items.length === 0" loading-label="Memuat koleksi foto galeri..." :empty-title="hasFilter ? 'Tidak ada foto yang cocok' : 'Belum ada foto di galeri'" :empty-description="hasFilter ? 'Coba ubah filter status, layanan, atau stylist.' : 'Unggah foto hasil potongan, pewarnaan, atau perawatan untuk ditampilkan di halaman salon.'" :empty-action-label="hasFilter ? undefined : 'Unggah foto pertama'" @retry="reload" @create="openCreate">
          <AdminGalleryGrid :items="items" :can-reorder="canReorder" :show-add-card="!hasFilter && page === 1" @create="openCreate" @edit="openEdit" @delete="(item) => { deleteTarget = item }" @toggle-active="onToggle" @move="onMove" />
          <AdminPaginationBar :pagination="pagination" item-label="foto" @update:page="(p) => { page = p }" @update:limit="(l) => { limit = l }" />
        </AdminDataState>
      </div>

      <AdminGalleryModal v-model:open="modalOpen" :item="editing" :services="services" :staff-list="staffList" :saving="saving" @save="onSave" />
      <AdminGalleryDeleteModal v-model:open="deleteModalOpen" :item="deleteTarget" :busy="deleting" @confirm="onConfirmDelete" />
    </template>
  </UDashboardPanel>
</template>

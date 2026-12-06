<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { galleryItemInputSchema, type GalleryItemInput } from '../../../../../../shared/schemas/adminContent'
import type { AdminGalleryItem, AdminService, AdminStaff } from '../../../../../../shared/types/admin'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ item: AdminGalleryItem | null, services: AdminService[], staffList: AdminStaff[], saving: boolean }>()
const emit = defineEmits<{ save: [payload: GalleryItemInput, id?: string] }>()

const uploading = ref(false)
const busy = computed(() => props.saving || uploading.value)
const guardedOpen = computed({
  get: () => open.value,
  set: (v: boolean) => { if (!v && busy.value) return; open.value = v },
})

const NONE = '__none__'
const state = reactive({ objectKey: '', caption: '', serviceId: NONE, staffId: NONE, isActive: true })

watch([open, () => props.item], () => {
  if (!open.value) return
  state.objectKey = props.item?.objectKey ?? ''
  state.caption = props.item?.caption ?? ''
  state.serviceId = props.item?.serviceId ?? NONE
  state.staffId = props.item?.staffId ?? NONE
  state.isActive = props.item?.isActive ?? true
}, { immediate: true })

const serviceOptions = computed(() => [{ label: 'Tanpa layanan', value: NONE }, ...props.services.map(s => ({ label: s.name, value: s.id }))])
const staffOptions = computed(() => [{ label: 'Tanpa stylist', value: NONE }, ...props.staffList.map(s => ({ label: s.name, value: s.id }))])
const formState = computed(() => ({
  objectKey: state.objectKey, caption: state.caption,
  serviceId: state.serviceId === NONE ? null : state.serviceId,
  staffId: state.staffId === NONE ? null : state.staffId,
  sortOrder: props.item?.sortOrder ?? 1, isActive: state.isActive,
}))

const onSubmit = (event: FormSubmitEvent<GalleryItemInput>) => { if (!busy.value) emit('save', event.data, props.item?.id) }
</script>

<template>
  <UModal
    v-model:open="guardedOpen"
    :dismissible="!busy"
    :close="!busy"
    :title="item ? 'Edit foto' : 'Unggah foto'"
    :description="item ? 'Ubah foto, caption, atau tag layanan dan stylist.' : 'Foto baru otomatis tampil di urutan pertama galeri.'"
    :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[540px]' }"
  >
    <template #body>
      <UForm id="admin-gallery-form" :schema="galleryItemInputSchema" :state="formState" class="space-y-4" @submit="onSubmit">
        <UFormField label="Foto hasil kerja" name="objectKey" required>
          <AdminGalleryDropzone v-model="state.objectKey" :initial-preview-url="item?.imageUrl ?? null" @update:uploading="(v) => { uploading = v }" />
        </UFormField>

        <UFormField label="Caption (opsional)" name="caption">
          <UTextarea v-model="state.caption" :rows="2" maxlength="200" placeholder="Contoh: Balayage caramel natural dengan blow lembut" class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
          <p class="mt-1 text-right text-[11px] tabular-nums text-[#57534E]">{{ state.caption.length }}/200</p>
        </UFormField>

        <div class="grid gap-3 sm:grid-cols-2">
          <UFormField label="Layanan (opsional)" name="serviceId"><USelect v-model="state.serviceId" :items="serviceOptions" value-key="value" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" /></UFormField>
          <UFormField label="Stylist (opsional)" name="staffId"><USelect v-model="state.staffId" :items="staffOptions" value-key="value" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" /></UFormField>
        </div>

        <div class="flex items-center justify-between gap-3 rounded-xl border border-[#E7E2D9] bg-[#FAF8F4] px-3.5 py-3">
          <div><p class="text-sm font-semibold text-[#1C1917]">Tampil di halaman salon</p><p class="text-xs text-[#57534E]">Jika mati, foto tetap tersimpan sebagai arsip tersembunyi.</p></div>
          <USwitch v-model="state.isActive" :disabled="busy" aria-label="Tampil di halaman salon" />
        </div>
      </UForm>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton type="button" variant="outline" color="neutral" class="min-h-11 justify-center rounded-xl border-[#E7E2D9] px-4 text-[#1C1917]" :disabled="busy" @click="guardedOpen = false">Batal</UButton>
        <UButton type="submit" form="admin-gallery-form" color="primary" class="min-h-11 justify-center rounded-xl bg-[#BE185D] px-5 text-white hover:bg-[#9D174D]" :loading="busy" :disabled="busy || !state.objectKey">
          {{ uploading ? 'Mengunggah foto...' : (item ? 'Simpan perubahan' : 'Simpan foto') }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>

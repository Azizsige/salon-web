<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { serviceCategoryInputSchema, type ServiceCategoryInput } from '../../../../../../shared/schemas/adminCatalog'
import type { AdminCategory } from '../../../../../../shared/types/admin'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ item: AdminCategory | null, saving: boolean }>()
const emit = defineEmits<{ save: [payload: ServiceCategoryInput, id?: string] }>()

const state = reactive({ name: '', slug: '', isActive: true })

watch([open, () => props.item], () => {
  if (!open.value) return
  state.name = props.item?.name ?? ''
  state.slug = props.item?.slug ?? ''
  state.isActive = props.item?.isActive ?? true
}, { immediate: true })

const onSubmit = (event: FormSubmitEvent<ServiceCategoryInput>) => emit('save', event.data, props.item?.id)
</script>

<template>
  <UModal v-model:open="open" :title="item ? 'Edit Kategori' : 'Tambah Kategori'" description="Kategori baru otomatis tampil di urutan paling atas." :ui="{ content: 'bg-white text-[#1C1917]' }">
    <template #body>
      <UForm id="admin-category-form" :schema="serviceCategoryInputSchema" :state="state" class="space-y-4" @submit="onSubmit">
        <UFormField label="Nama kategori" name="name" required>
          <UInput v-model="state.name" placeholder="Misal: Haircut, Coloring, Treatment" class="w-full" />
        </UFormField>
        <UFormField label="Slug (opsional)" name="slug" hint="Kosongkan agar dibuat otomatis dari nama kategori.">
          <UInput v-model="state.slug" placeholder="haircut" class="w-full font-mono text-sm" />
        </UFormField>
        <UFormField label="Status tampil" name="isActive">
          <div class="flex min-h-10 items-center gap-3">
            <USwitch v-model="state.isActive" />
            <span class="text-sm text-[#57534E]">{{ state.isActive ? 'Aktif' : 'Nonaktif' }}</span>
          </div>
        </UFormField>
      </UForm>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton type="button" variant="outline" color="neutral" class="min-h-11" :disabled="saving" @click="open = false">Batal</UButton>
        <UButton type="submit" form="admin-category-form" color="primary" class="min-h-11 bg-[#BE185D] text-white hover:bg-[#9D174D]" :loading="saving">
          {{ item ? 'Simpan Perubahan' : 'Simpan Kategori' }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>

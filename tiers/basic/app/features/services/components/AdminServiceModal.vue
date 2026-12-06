<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { serviceInputSchema, type ServiceInput } from '../../../../../../shared/schemas/adminCatalog'
import type { AdminCategory, AdminService } from '../../../../../../shared/types/admin'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ item: AdminService | null, categories: AdminCategory[], saving: boolean }>()
const emit = defineEmits<{ save: [payload: ServiceInput, id?: string] }>()

const state = reactive({
  categoryId: '',
  name: '',
  description: '',
  priceIdr: 150000,
  durationMinutes: 60,
  isActive: true,
})

watch([open, () => props.item], () => {
  if (!open.value) return
  state.categoryId = props.item?.categoryId ?? props.categories[0]?.id ?? ''
  state.name = props.item?.name ?? ''
  state.description = props.item?.description ?? ''
  state.priceIdr = props.item?.priceIdr ?? 150000
  state.durationMinutes = props.item?.durationMinutes ?? 60
  state.isActive = props.item?.isActive ?? true
}, { immediate: true })

const categoryOptions = computed(() => props.categories.map(cat => ({ label: cat.name, value: cat.id })))
const onSubmit = (event: FormSubmitEvent<ServiceInput>) => emit('save', event.data, props.item?.id)
</script>

<template>
  <UModal v-model:open="open" :title="item ? 'Edit Layanan' : 'Tambah Layanan'" description="Layanan baru otomatis tampil di urutan paling atas." :ui="{ content: 'bg-white text-[#1C1917]' }">
    <template #body>
      <UForm id="admin-service-form" :schema="serviceInputSchema" :state="state" class="space-y-4" @submit="onSubmit">
        <UFormField label="Kategori layanan" name="categoryId" required>
          <USelect v-model="state.categoryId" :items="categoryOptions" value-key="value" class="w-full" />
        </UFormField>
        <UFormField label="Nama layanan" name="name" required>
          <UInput v-model="state.name" placeholder="Misal: Haircut & Blow Dry" class="w-full" />
        </UFormField>
        <div class="grid gap-4 sm:grid-cols-2">
          <UFormField label="Harga (Rupiah)" name="priceIdr" required>
            <UInputNumber
              v-model="state.priceIdr"
              :min="0"
              :max="100000000"
              :step="1000"
              :step-snapping="false"
              :increment="false"
              :decrement="false"
              disable-wheel-change
              locale="id-ID"
              :format-options="{ style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }"
              placeholder="Rp 150.000"
              class="w-full tabular-nums"
            />
          </UFormField>
          <UFormField label="Durasi (menit)" name="durationMinutes" required>
            <UInputNumber
              v-model="state.durationMinutes"
              :min="5"
              :max="600"
              :step="5"
              :step-snapping="false"
              :increment="false"
              :decrement="false"
              disable-wheel-change
              locale="id-ID"
              :format-options="{ maximumFractionDigits: 0 }"
              placeholder="60"
              class="w-full tabular-nums"
            />
          </UFormField>
        </div>
        <UFormField label="Deskripsi singkat" name="description">
          <UTextarea v-model="state.description" :rows="3" placeholder="Jelaskan singkat apa yang termasuk dalam layanan ini" class="w-full" />
        </UFormField>
        <UFormField label="Status tampil" name="isActive">
          <div class="flex min-h-10 items-center gap-3">
            <USwitch v-model="state.isActive" />
            <span class="text-sm text-[#57534E]">{{ state.isActive ? 'Tampil di situs' : 'Disembunyikan' }}</span>
          </div>
        </UFormField>
      </UForm>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton type="button" variant="outline" color="neutral" class="min-h-11" :disabled="saving" @click="open = false">Batal</UButton>
        <UButton type="submit" form="admin-service-form" color="primary" class="min-h-11 bg-[#BE185D] text-white hover:bg-[#9D174D]" :loading="saving">
          {{ item ? 'Simpan Perubahan' : 'Simpan Layanan' }}
        </UButton>
      </div>
    </template>
  </UModal>
</template>

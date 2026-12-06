<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { staffInputSchema, type StaffInput } from '../../../../../../shared/schemas/adminCatalog'
import type { AdminStaff } from '../../../../../../shared/types/admin'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ item: AdminStaff | null, saving: boolean }>()
const emit = defineEmits<{ save: [payload: StaffInput, id?: string] }>()

const uploading = ref(false)
const busy = computed(() => props.saving || uploading.value)
const guardedOpen = computed({
  get: () => open.value,
  set: (v: boolean) => { if (!v && busy.value) return; open.value = v },
})

const state = reactive({ name: '', roleTitle: '', bio: '', photoObjectKey: null as string | null, isActive: true })

watch([open, () => props.item], () => {
  if (!open.value) return
  state.name = props.item?.name ?? ''
  state.roleTitle = props.item?.roleTitle ?? ''
  state.bio = props.item?.bio ?? ''
  state.photoObjectKey = props.item?.photoObjectKey ?? null
  state.isActive = props.item?.isActive ?? true
}, { immediate: true })

const onSubmit = (event: FormSubmitEvent<StaffInput>) => { if (!busy.value) emit('save', event.data, props.item?.id) }
</script>

<template>
  <USlideover
    v-model:open="guardedOpen"
    side="right"
    :dismissible="!busy"
    :close="!busy"
    :title="item ? 'Edit stylist' : 'Tambah stylist'"
    description="Stylist baru otomatis tampil di urutan paling atas."
    :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[440px]' }"
  >
    <template #body>
      <UForm id="admin-staff-form" :schema="staffInputSchema" :state="state" class="space-y-4" @submit="onSubmit">
        <AdminImageField
          v-model="state.photoObjectKey"
          folder="staff"
          label="Foto potret stylist (opsional)"
          :initial-preview-url="item?.photoUrl ?? null"
          hint="Rasio potret 4:5 (JPG, PNG, WebP maks. 5 MB). Jika kosong, inisial nama ditampilkan."
          @update:uploading="(v) => { uploading = v }"
        />

        <UFormField label="Nama" name="name" required>
          <UInput v-model="state.name" placeholder="Nama stylist" class="w-full" />
        </UFormField>

        <UFormField label="Jabatan" name="roleTitle" required>
          <UInput v-model="state.roleTitle" placeholder="Contoh: Senior Hair Stylist" class="w-full" />
        </UFormField>

        <UFormField label="Bio singkat" name="bio">
          <UTextarea v-model="state.bio" :rows="4" :maxlength="600" placeholder="Keahlian dan gaya perawatan rambutnya" class="w-full" />
          <template #hint>
            <span class="tabular-nums text-[#57534E]">{{ state.bio.length }}/600</span>
          </template>
        </UFormField>

        <div class="flex items-center justify-between gap-3 rounded-xl border border-[#E7E2D9] bg-[#FAF8F5] px-4 py-3">
          <div class="min-w-0">
            <p class="text-sm font-semibold text-[#1C1917]">Tampil di halaman salon</p>
            <p class="text-xs text-[#57534E]">Profil stylist ditampilkan di halaman publik salon.</p>
          </div>
          <USwitch v-model="state.isActive" :disabled="busy" aria-label="Tampil di halaman salon" />
        </div>
      </UForm>
    </template>

    <template #footer>
      <div class="flex w-full gap-2">
        <UButton type="button" variant="outline" color="neutral" class="min-h-11 flex-1 justify-center rounded-xl border-[#E7E2D9]" :disabled="busy" @click="guardedOpen = false">
          Batal
        </UButton>
        <UButton type="submit" form="admin-staff-form" color="primary" class="min-h-11 flex-1 justify-center rounded-xl bg-[#BE185D] text-white hover:bg-[#9D174D]" :loading="busy" :disabled="busy">
          {{ uploading ? 'Mengunggah foto...' : (item ? 'Simpan perubahan' : 'Simpan stylist') }}
        </UButton>
      </div>
    </template>
  </USlideover>
</template>

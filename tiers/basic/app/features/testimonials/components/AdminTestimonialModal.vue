<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { testimonialInputSchema, type TestimonialInput } from '../../../../../../shared/schemas/adminContent'
import type { AdminService, AdminTestimonial } from '../../../../../../shared/types/admin'
import { getAvatarTintClass, getTestimonialInitials, TESTIMONIAL_SOURCES } from '../utils/testimonialDisplay'

const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ item: AdminTestimonial | null, services: AdminService[], saving: boolean }>()
const emit = defineEmits<{ save: [payload: TestimonialInput, id?: string] }>()

const NONE = '__none__'
const state = reactive({ customerName: '', rating: 5, content: '', source: 'Google Maps', sourceUrl: '', reviewedAt: '', serviceId: NONE, isActive: true, isFeatured: false })

watch([open, () => props.item], () => {
  if (!open.value) return
  const src = props.item?.source
  Object.assign(state, {
    customerName: props.item?.customerName ?? '',
    rating: props.item?.rating ?? 5,
    content: props.item?.content ?? '',
    source: !src || src.toLowerCase() === 'contoh demo' ? 'Google Maps' : src,
    sourceUrl: props.item?.sourceUrl ?? '',
    reviewedAt: props.item?.reviewedAt ?? '',
    serviceId: props.item?.serviceId ?? NONE,
    isActive: props.item ? (props.item.isDemo ? true : props.item.isActive) : true,
    isFeatured: props.item?.isFeatured ?? false,
  })
}, { immediate: true })

const sourceOptions: Array<{ label: string, value: string }> = TESTIMONIAL_SOURCES.map(label => ({ label, value: label }))
const serviceOptions = computed(() => [{ label: 'Tanpa tag layanan', value: NONE }, ...props.services.map(s => ({ label: s.name, value: s.id }))])
const formState = computed(() => ({
  customerName: state.customerName, rating: state.rating, content: state.content, source: state.source,
  sourceUrl: state.sourceUrl || null, reviewedAt: state.reviewedAt || null,
  serviceId: state.serviceId === NONE ? null : state.serviceId,
  sortOrder: props.item?.sortOrder ?? 1, isActive: state.isActive, isFeatured: state.isFeatured,
}))

const onSubmit = (event: FormSubmitEvent<TestimonialInput>) => emit('save', event.data, props.item?.id)
</script>

<template>
  <UModal v-model:open="open" :title="item ? 'Edit testimoni' : 'Tambah testimoni'" description="Hanya masukkan ulasan asli dan sertakan sumbernya." :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[560px]' }">
    <template #body>
      <UForm id="admin-testimonial-form" :schema="testimonialInputSchema" :state="formState" class="space-y-3.5" @submit="onSubmit">
        <div class="flex items-center gap-4">
          <span class="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-lg font-bold" :class="getAvatarTintClass(state.customerName || 'N')">{{ getTestimonialInitials(state.customerName) }}</span>
          <UFormField label="Nama pelanggan" name="customerName" required class="flex-1"><UInput v-model="state.customerName" placeholder="Contoh: Nadia Putri" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" /></UFormField>
        </div>

        <UFormField label="Rating" name="rating" required>
          <div class="flex items-center gap-1">
            <button v-for="n in 5" :key="n" type="button" :aria-label="`${n} bintang`" :aria-pressed="state.rating === n" class="inline-flex h-10 w-10 items-center justify-center rounded-lg hover:bg-[#FAF8F4]" @click="state.rating = n">
              <UIcon name="i-heroicons-star-solid" aria-hidden="true" class="h-7 w-7" :class="n <= state.rating ? 'text-[#F59E0B]' : 'text-[#E7E2D9]'" />
            </button>
            <span class="ml-2 text-sm font-medium tabular-nums text-[#57534E]">{{ state.rating }} dari 5</span>
          </div>
        </UFormField>

        <UFormField label="Isi ulasan" name="content" required>
          <UTextarea v-model="state.content" :rows="4" maxlength="800" placeholder="Salin ulasan persis seperti aslinya" class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
          <p class="mt-1 text-right text-[11px] tabular-nums text-[#57534E]">{{ state.content.length }}/800</p>
        </UFormField>

        <div class="grid gap-3 sm:grid-cols-2">
          <UFormField label="Sumber" name="source"><USelect v-model="state.source" :items="sourceOptions" value-key="value" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" /></UFormField>
          <UFormField label="Tanggal ulasan (opsional)" name="reviewedAt"><AdminDateField v-model="state.reviewedAt" /></UFormField>
        </div>

        <UFormField label="Tautan ulasan asli (opsional)" name="sourceUrl"><UInput v-model="state.sourceUrl" type="url" placeholder="https://maps.app.goo.gl/..." class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" /></UFormField>
        <UFormField label="Layanan yang dipakai (opsional)" name="serviceId"><USelect v-model="state.serviceId" :items="serviceOptions" value-key="value" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" /></UFormField>

        <div class="space-y-2 pt-1">
          <div class="flex items-center justify-between gap-3 rounded-xl bg-[#F7F5F1] px-4 py-3">
            <div><p class="text-sm font-semibold text-[#1C1917]">Tampil di halaman salon</p><p class="text-xs text-[#57534E]">Matikan untuk menyembunyikan sementara.</p></div>
            <USwitch v-model="state.isActive" aria-label="Tampil di halaman salon" />
          </div>
          <div class="flex items-center justify-between gap-3 rounded-xl bg-[#F7F5F1] px-4 py-3">
            <div><p class="text-sm font-semibold text-[#1C1917]">Jadikan unggulan</p><p class="text-xs text-[#57534E]">Tampil paling depan di beranda (maksimal 3).</p></div>
            <USwitch v-model="state.isFeatured" aria-label="Jadikan unggulan" />
          </div>
        </div>
      </UForm>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton type="button" variant="outline" color="neutral" class="min-h-11 rounded-xl border-[#E7E2D9] px-4 text-[#1C1917]" :disabled="saving" @click="open = false">Batal</UButton>
        <UButton type="submit" form="admin-testimonial-form" color="primary" class="min-h-11 rounded-xl bg-[#BE185D] px-5 text-white hover:bg-[#9D174D]" :loading="saving">{{ item ? 'Simpan perubahan' : 'Simpan testimoni' }}</UButton>
      </div>
    </template>
  </UModal>
</template>

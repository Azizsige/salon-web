<script setup lang="ts">
const open = defineModel<boolean>('open', { required: true })
const props = defineProps<{ defaultSalonName?: string }>()

const toast = useToast()
const salonName = ref('')
const note = ref('')
const submitting = ref(false)

watch(open, (isOpen) => {
  if (!isOpen) return
  salonName.value = props.defaultSalonName || ''
  note.value = ''
})

function onSubmit() {
  if (!salonName.value.trim()) return
  submitting.value = true
  toast.add({
    title: 'Permintaan upgrade dicatat',
    description: `Pengajuan Paket Standard untuk ${salonName.value.trim()} siap ditinjau oleh pengelola situs Anda.`,
    color: 'success',
  })
  submitting.value = false
  open.value = false
}
</script>

<template>
  <UModal
    v-model:open="open"
    title="Ajukan Upgrade Paket"
    description="Lengkapi informasi permintaan upgrade ke Paket Standard."
    :ui="{ content: 'bg-white text-[#1C1917] sm:max-w-[500px]' }"
  >
    <template #body>
      <form id="upgrade-request-form" class="space-y-4" @submit.prevent="onSubmit">
        <div class="rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] px-4 py-3">
          <p class="text-xs font-semibold text-[#9D174D]">Paket tujuan</p>
          <p class="mt-0.5 text-sm font-bold text-[#1C1917]">Paket Standard</p>
        </div>

        <UFormField label="Nama Salon" name="salonName" required>
          <UInput v-model="salonName" required placeholder="Masukkan nama salon Anda" class="w-full" :ui="{ base: 'min-h-11 bg-white text-[#1C1917]' }" />
        </UFormField>

        <UFormField label="Catatan tambahan (opsional)" name="note">
          <UTextarea v-model="note" :rows="3" placeholder="Pertanyaan atau kebutuhan operasional tambahan..." class="w-full" :ui="{ base: 'bg-white text-[#1C1917]' }" />
        </UFormField>

        <p class="text-xs leading-relaxed text-[#57534E]">
          Pengajuan belum mengaktifkan paket secara otomatis. Pengelola akan meninjau permintaan dan menghubungi Anda untuk aktivasi layer Standard.
        </p>
      </form>
    </template>

    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton type="button" variant="outline" color="neutral" class="min-h-11 justify-center rounded-xl border-[#E7E2D9] px-4 text-[#1C1917]" @click="open = false">
          Batal
        </UButton>
        <UButton type="submit" form="upgrade-request-form" color="primary" class="min-h-11 justify-center rounded-xl bg-[#BE185D] px-5 text-white hover:bg-[#9D174D]" :loading="submitting" :disabled="!salonName.trim()">
          Kirim Pengajuan
        </UButton>
      </div>
    </template>
  </UModal>
</template>

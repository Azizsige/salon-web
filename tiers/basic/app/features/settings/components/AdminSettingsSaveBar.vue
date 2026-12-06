<script setup lang="ts">
defineProps<{
  visible: boolean
  saving: boolean
}>()

const emit = defineEmits<{
  revert: []
  save: []
}>()
</script>

<template>
  <Transition
    enter-active-class="transition duration-200 ease-out"
    enter-from-class="translate-y-4 opacity-0"
    leave-active-class="transition duration-150 ease-in"
    leave-to-class="translate-y-4 opacity-0"
  >
    <div v-if="visible" class="pointer-events-none fixed inset-x-0 bottom-5 z-30 flex justify-center px-4 lg:left-[240px]">
      <div class="pointer-events-auto flex flex-wrap items-center justify-center gap-3 rounded-2xl bg-[#1C1917] px-5 py-3 text-white shadow-xl" role="region" aria-label="Simpan perubahan pengaturan">
        <span class="text-sm font-medium">Ada perubahan yang belum disimpan</span>
        <div class="flex items-center gap-2">
          <UButton type="button" variant="outline" color="neutral" class="min-h-10 rounded-xl border-[#57534E] bg-transparent px-3.5 text-sm font-semibold text-[#E7E2D9] hover:bg-[#292524]" :disabled="saving" @click="emit('revert')">
            Batalkan
          </UButton>
          <UButton type="button" color="primary" class="min-h-10 rounded-xl bg-[#BE185D] px-4 text-sm font-semibold text-white hover:bg-[#9D174D]" :loading="saving" @click="emit('save')">
            Simpan perubahan
          </UButton>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import { adminLoginSchema, type AdminLoginInput } from '../../../../../../shared/schemas/auth'

const route = useRoute()
const { signIn } = useAdminAuth()

const state = reactive<AdminLoginInput>({ email: '', password: '' })
const showPassword = ref(false)
const submitting = ref(false)
const errorMessage = ref('')

async function onSubmit(event: FormSubmitEvent<AdminLoginInput>) {
  errorMessage.value = ''
  submitting.value = true

  try {
    const result = await signIn(event.data.email, event.data.password)
    if (result.error) {
      errorMessage.value = result.error
      return
    }

    const rawRedirect = typeof route.query.redirect === 'string' ? route.query.redirect : ''
    const target = rawRedirect.startsWith('/admin') && rawRedirect !== '/admin/login'
      ? rawRedirect
      : '/admin'
    await navigateTo(target, { replace: true })
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <UForm :schema="adminLoginSchema" :state="state" class="space-y-5" @submit="onSubmit">
    <UAlert
      v-if="errorMessage"
      color="error"
      variant="soft"
      icon="i-heroicons-exclamation-circle"
      title="Gagal masuk"
      :description="errorMessage"
      role="alert"
    />

    <UFormField label="Email admin" name="email" required>
      <UInput
        v-model="state.email"
        type="email"
        autocomplete="email"
        placeholder="admin@namasalon.com"
        size="lg"
        class="w-full"
        :ui="{ base: 'min-h-11 bg-white text-[#1C1917] placeholder:text-[#78716C]' }"
      />
    </UFormField>

    <UFormField label="Kata sandi" name="password" required>
      <UInput
        v-model="state.password"
        :type="showPassword ? 'text' : 'password'"
        autocomplete="current-password"
        placeholder="Masukkan kata sandi"
        size="lg"
        class="w-full"
        :ui="{ base: 'min-h-11 bg-white text-[#1C1917] placeholder:text-[#78716C]' }"
      >
        <template #trailing>
          <button
            type="button"
            class="inline-flex min-h-9 min-w-9 items-center justify-center rounded text-xs font-medium text-[#57534E] hover:text-[#1C1917]"
            :aria-label="showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'"
            :aria-pressed="showPassword"
            @click="showPassword = !showPassword"
          >
            {{ showPassword ? 'Tutup' : 'Lihat' }}
          </button>
        </template>
      </UInput>
    </UFormField>

    <UButton
      type="submit"
      color="primary"
      size="lg"
      block
      :loading="submitting"
      :disabled="submitting"
      class="min-h-11 bg-[#BE185D] text-white hover:bg-[#9D174D] active:bg-[#831843]"
    >
      {{ submitting ? 'Memeriksa akun...' : 'Masuk ke Panel Admin' }}
    </UButton>
  </UForm>
</template>

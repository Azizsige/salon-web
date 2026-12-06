<script setup lang="ts">
definePageMeta({ layout: 'admin' })

useHead({
  title: 'Uji Unggah Gambar | Panel Admin',
})
</script>

<template>
  <UDashboardPanel id="admin-storage-test" :ui="{ body: 'p-4 sm:p-6' }">
    <template #header>
      <AdminPageHeader
        title="Uji Unggah Gambar"
        subtitle="Verifikasi presigned upload langsung dari browser ke ImageKit atau Cloudflare R2."
      />
    </template>

    <template #body>
      <div class="mx-auto max-w-xl rounded-xl border border-[#E7E5E4] bg-white p-6">
        <StorageUploadTester />
      </div>
    </template>
  </UDashboardPanel>
</template>

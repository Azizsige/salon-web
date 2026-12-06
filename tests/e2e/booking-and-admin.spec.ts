import { expect, test } from '@playwright/test'

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@salon.local'
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'AdminSalon123!'

function tomorrowIso(): string {
  const dt = new Date()
  dt.setDate(dt.getDate() + 1)
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`
}

test.describe('Alur Paket Basic: booking publik, login admin, dan proteksi akses', () => {
  test('pengunjung mengirim booking, admin login, mengubah status, dan fitur Standard terkunci', async ({ page, request }) => {
    const unauthRes = await request.get('/api/admin/bookings')
    expect(unauthRes.status()).toBe(401)

    const standardRes = await request.get('/api/public/slots')
    expect(standardRes.status()).toBe(404)

    await page.goto('/')
    await expect(page.locator('#booking')).toBeVisible()

    // Submit dengan field nama kosong harus menampilkan pesan validasi
    await page.getByRole('button', { name: 'Kirim Permintaan Booking' }).click()
    await expect(page.getByText('Nama lengkap minimal 2 karakter.')).toBeVisible()

    const uniqueName = `Tamu E2E ${Date.now().toString().slice(-4)}`
    await page.locator('#booking-requested-date').fill(tomorrowIso())
    await page.locator('#booking-requested-time').fill('11:30')
    await page.locator('#booking-customer-name').fill(uniqueName)
    await page.locator('#booking-customer-wa').fill('081200009999')
    await page.locator('#booking-notes').fill('Uji alur booking otomatis')
    await page.getByRole('button', { name: 'Kirim Permintaan Booking' }).click()

    await expect(page.getByText('Permintaan Tercatat')).toBeVisible()
    const codeHeading = await page.getByRole('heading', { name: /Kode Booking SLN-/ }).textContent()
    expect(codeHeading).toMatch(/SLN-\d{6}-[A-Z2-9]{4}/)

    // Admin login dan kelola booking baru
    await page.goto('/admin/login')
    await page.locator('input[name="email"]').fill(ADMIN_EMAIL)
    await page.locator('input[name="password"]').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: 'Masuk ke Panel Admin' }).click()

    await expect(page).toHaveURL(/\/admin$/)
    await expect(page.getByRole('heading', { name: /Daftar Booking/ }).first()).toBeVisible()

    const row = page.locator('tbody tr', { hasText: uniqueName })
    await expect(row).toBeVisible()
    await expect(row.getByRole('link', { name: /Konfirmasi WA/ })).toHaveAttribute('href', /https:\/\/wa\.me\/6281200009999\?text=/)

    await row.getByRole('button', { name: 'Ubah Status' }).click()
    await page.locator('#admin-booking-status').selectOption('confirmed')
    await page.getByRole('button', { name: 'Simpan Status' }).click()
    await expect(row.getByText('Dikonfirmasi')).toBeVisible()

    // Verifikasi menu Standard tampil terkunci dan membuka halaman upgrade
    await page.getByRole('link', { name: /Jam Operasional/ }).click()
    await expect(page).toHaveURL(/\/admin\/upgrade\?feature=businessHours/)
  })

  test('endpoint publik menolak spam honeypot dan input tidak valid', async ({ request }) => {
    const landingRes = await request.get('/api/public/landing')
    expect(landingRes.ok()).toBe(true)
    const landing = await landingRes.json()
    const firstServiceId = landing?.categories?.[0]?.services?.[0]?.id ?? landing?.data?.categories?.[0]?.services?.[0]?.id
    expect(firstServiceId).toBeTruthy()

    const invalidRes = await request.post('/api/public/bookings', {
      data: {
        serviceId: firstServiceId,
        requestedDate: tomorrowIso(),
        requestedTime: '99:99',
        customerName: 'A',
        customerWhatsapp: '123',
      },
    })
    expect(invalidRes.status()).toBe(422)

    const spamRes = await request.post('/api/public/bookings', {
      data: {
        serviceId: firstServiceId,
        requestedDate: tomorrowIso(),
        requestedTime: '14:00',
        customerName: 'Spam Bot',
        customerWhatsapp: '081200008888',
        website: 'https://spam-link.example',
      },
    })
    expect(spamRes.status()).toBe(400)
  })
})

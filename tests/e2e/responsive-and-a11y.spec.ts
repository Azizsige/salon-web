import { expect, test } from '@playwright/test'

const ADMIN_EMAIL = process.env.SEED_ADMIN_EMAIL || 'admin@salon.local'
const ADMIN_PASSWORD = process.env.SEED_ADMIN_PASSWORD || 'AdminSalon123!'

test.describe('Responsivitas seluler, aksesibilitas dasar, dan bebas error konsol', () => {
  test('halaman publik bebas error konsol, tombol Pesan memilih layanan, dan mobile tanpa overflow', async ({ page }) => {
    const consoleErrors: string[] = []
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text())
    })
    page.on('pageerror', err => consoleErrors.push(err.message))

    await page.setViewportSize({ width: 1280, height: 800 })
    await page.goto('/')
    await expect(page.locator('#booking')).toBeVisible()

    // Klik tombol Pesan pada layanan pertama dan cek select layanan berubah
    const firstOrderBtn = page.locator('#layanan button', { hasText: 'Pesan' }).first()
    await expect(firstOrderBtn).toBeVisible()
    await firstOrderBtn.click()
    const selectedVal = await page.locator('#booking-service').inputValue()
    expect(selectedVal.length).toBeGreaterThan(10)

    // Cek viewport seluler 375px tanpa horizontal overflow dan menu mobile berfungsi
    await page.setViewportSize({ width: 375, height: 812 })
    const overflowPublic = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflowPublic).toBe(false)

    const menuBtn = page.getByRole('button', { name: 'Menu' })
    await menuBtn.click()
    await expect(page.locator('#public-mobile-nav')).toBeVisible()
    await expect(page.locator('#public-mobile-nav a[href="#booking"]')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(page.locator('#public-mobile-nav')).toBeHidden()

    expect(consoleErrors).toEqual([])
  })

  test('halaman Daftar Booking admin rapi di seluler tanpa horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 })
    await page.goto('/admin/login')
    await page.locator('input[name="email"]').fill(ADMIN_EMAIL)
    await page.locator('input[name="password"]').fill(ADMIN_PASSWORD)
    await page.getByRole('button', { name: 'Masuk ke Panel Admin' }).click()

    await expect(page).toHaveURL(/\/admin$/)
    await expect(page.getByRole('heading', { name: /Daftar Booking/ }).first()).toBeVisible()
    const overflowAdmin = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)
    expect(overflowAdmin).toBe(false)
  })
})

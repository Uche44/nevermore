import { expect, test } from '@playwright/test'

// `?3d=off` keeps the smoke run on the 2D fallback, so it does not depend on a GPU.

test('search, open a house, book a viewing, and see it again after a reload', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto('/listings?3d=off')
  await page.getByPlaceholder(/search by manor/i).fill('lighthouse')
  await expect(page.locator('article')).toHaveCount(1)
  await page.getByRole('link', { name: 'Marrow Point Lighthouse' }).click()
  await expect(page).toHaveURL(/\/properties\/marrow-point-lighthouse/)

  const form = page.getByRole('form', { name: 'Request a viewing' })
  await form.getByLabel('Name for the guest list').fill('Ada Quill')
  await form.getByLabel('Mortal telegraph (email)').fill('ada@example.com')
  const when = new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().slice(0, 10)
  await form.getByLabel('Date').fill(when)
  await form.getByLabel('Hour').selectOption({ index: 1 })
  await form.getByRole('checkbox').check()
  await form.getByRole('button', { name: /seal the appointment/i }).click()

  await expect(page.getByRole('heading', { name: 'Your viewing is scheduled.' })).toBeVisible()
  await page.reload()
  await expect(page.getByRole('heading', { name: 'Your viewing is scheduled.' })).toBeVisible()
  expect(errors).toEqual([])
})

test('blood is a gauge: one streak per scare level, none on the friendly house', async ({ page }) => {
  await page.goto('/listings?3d=off')
  const streaks = (name: string) => page.locator('article', { hasText: name }).locator('.run').count()
  expect(await streaks('Marrow Point Lighthouse')).toBe(5)
  expect(await streaks('Hollowmere Cottage')).toBe(0)
})

test('Faint of Heart hides the blood', async ({ page }) => {
  await page.goto('/listings?3d=off')
  await expect(page.locator('.blood-runs').first()).toBeVisible()
  await page.getByRole('switch', { name: /faint/i }).click()
  await expect(page.locator('.blood-runs').first()).toBeHidden()
})

test('reduced motion stops the blood animating', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/listings?3d=off')
  const name = await page.locator('.run-fall').first().evaluate((el) => getComputedStyle(el).animationName)
  expect(name).toBe('none')
})

test('the filters work from the keyboard alone', async ({ page }) => {
  await page.goto('/listings?3d=off')
  const chip = page.getByRole('button', { name: '1700s' })
  await chip.focus()
  await page.keyboard.press('Enter')
  await expect(chip).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('article')).toHaveCount(1)
})

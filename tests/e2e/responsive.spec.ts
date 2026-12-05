import { expect, test } from '@playwright/test'
import { freshStart, noHorizontalScroll, playPathUI } from './utils'

const WIDTHS = [
  [360, 740],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1366, 800],
] as const

for (const [w, h] of WIDTHS) {
  test(`sem rolagem horizontal e com alvos de toque confortáveis em ${w}px`, async ({ page }) => {
    await page.setViewportSize({ width: w, height: h })
    await page.goto('/')
    await page.evaluate(() => localStorage.clear())
    await page.reload()
    await noHorizontalScroll(page)
    await page.getByRole('button', { name: 'Escolher profissão' }).click()
    await noHorizontalScroll(page)
    for (const box of await page.locator('.job').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))) {
      expect(box).toBeGreaterThanOrEqual(48)
    }
    await freshStart(page, 'caixa')
    await noHorizontalScroll(page)
    for (const box of await page.locator('.choice').evaluateAll((els) => els.map((e) => e.getBoundingClientRect().height))) {
      expect(box).toBeGreaterThanOrEqual(48)
    }
    // percorre formatos diferentes: presencial, chat (rádio), notificação, e o intervalo
    for (const id of ['a', 'a', 'a', 'a', 'a']) {
      await playPathUI(page, [id])
      await noHorizontalScroll(page)
    }
    await expect(page.getByRole('heading', { name: 'Intervalo do café' })).toBeVisible()
    await noHorizontalScroll(page)
  })
}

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
    // A cena ilustrada mostra o protagonista e quem fala; texto legível.
    await expect(page.locator('.scene-art .fig--hero')).toBeVisible()
    await expect(page.locator('.scene-art .fig--speaker')).toBeVisible()
    const art = await page.locator('.scene-art').boundingBox()
    const choices = await page.locator('.choices').boundingBox()
    expect(art!.height).toBeGreaterThan(180)
    if (w >= 1024) {
      // Desktop: a cena ocupa a largura toda e o painel de decisão fica sobre o lado direito do cenário.
      expect(art!.width).toBeGreaterThan(900)
      expect(choices!.x).toBeGreaterThan(art!.x + art!.width * 0.55)
      expect(choices!.y + choices!.height).toBeLessThanOrEqual(art!.y + art!.height + 1)
    } else {
      // Celular e tablet: escolhas abaixo da cena.
      expect(choices!.y).toBeGreaterThan(art!.y + art!.height)
    }
    // Barra superior: progresso não pode invadir os botões de som/pausa.
    const dots = await page.locator('.progress-dots').boundingBox()
    const actions = await page.locator('.topbar-actions').boundingBox()
    expect(dots!.x + dots!.width).toBeLessThanOrEqual(actions!.x)
    const fontSize = await page.locator('.choice-label').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
    expect(fontSize).toBeGreaterThanOrEqual(15)
    // percorre formatos diferentes: presencial, chat (rádio), notificação, e o intervalo
    for (const id of ['a', 'a', 'a', 'a', 'a']) {
      await playPathUI(page, [id])
      await noHorizontalScroll(page)
      if (await page.locator('.scene-art').isVisible()) await expect(page.locator('.scene-art .fig--hero')).toBeVisible()
    }
    await expect(page.getByRole('heading', { name: 'Intervalo do café' })).toBeVisible()
    await noHorizontalScroll(page)
  })
}

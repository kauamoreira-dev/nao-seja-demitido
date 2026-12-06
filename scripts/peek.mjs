// Captura rápida das cenas para inspeção visual (celular e desktop).
// Uso: node scripts/peek.mjs <pasta-de-saída>  (com `npx vite --port 5179` rodando)
import { chromium } from '@playwright/test'
const base = process.env.BASE ?? 'http://localhost:5179'
const out = process.argv[2]
const browser = await chromium.launch()
const errors = []
for (const [tag, w, h] of [['m', 390, 844], ['d', 1440, 900]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(base)
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.waitForTimeout(600)
  await page.screenshot({ path: `${out}/${tag}-01-title.png` })
  await page.getByRole('button', { name: 'Escolher profissão' }).click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${out}/${tag}-02-select.png`, fullPage: tag === 'm' })
  for (const [prof, shots] of [['programador', [1, 2, 10]], ['garcom', [2, 4]], ['caixa', [3, 6]]]) {
    await page.locator(`[data-profession="${prof}"]`).click()
    await page.waitForTimeout(400)
    if (prof === 'garcom') await page.screenshot({ path: `${out}/${tag}-03-briefing.png`, fullPage: tag === 'm' })
    await page.getByRole('button', { name: 'Bater o ponto' }).click()
    for (let i = 1; i <= 10; i++) {
      await page.waitForTimeout(350)
      if (await page.locator('.dayend').isVisible()) {
        if (prof === 'caixa') await page.screenshot({ path: `${out}/${tag}-07-break.png`, fullPage: tag === 'm' })
        await page.getByRole('button', { name: 'Voltar ao trabalho' }).click()
        await page.waitForTimeout(350)
      }
      if (await page.locator('.reveal').isVisible()) break
      if (shots.includes(i)) await page.screenshot({ path: `${out}/${tag}-scene-${prof}-${i}.png`, fullPage: tag === 'm' })
      await page.locator('.choice').nth(i % 3).click()
      await page.waitForTimeout(350)
      if (shots[0] === i) await page.screenshot({ path: `${out}/${tag}-outcome-${prof}-${i}.png`, fullPage: tag === 'm' })
      await page.locator('.outcome .btn--primary').click()
    }
    await page.waitForTimeout(400)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await page.waitForTimeout(900)
    if (prof === 'caixa') await page.screenshot({ path: `${out}/${tag}-08-results.png`, fullPage: true })
    await page.getByRole('button', { name: 'Tentar outra profissão' }).first().click()
    await page.waitForTimeout(400)
  }
  const sw = await page.evaluate(() => document.documentElement.scrollWidth)
  console.log(tag, 'scrollWidth', sw)
  await page.close()
}
console.log('errors:', errors)
await browser.close()

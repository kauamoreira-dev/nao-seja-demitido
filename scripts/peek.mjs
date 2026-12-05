// Captura rápida das telas para inspeção visual durante o desenvolvimento.
// Uso: node scripts/peek.mjs <pasta-de-saída>  (com `npx vite --port 5179` rodando)
import { chromium } from '@playwright/test'
const base = process.env.BASE ?? 'http://localhost:5179'
const out = process.argv[2]
const w = Number(process.env.W ?? 390), h = Number(process.env.H ?? 844)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: 'reduce' })
const errors = []
page.on('pageerror', (e) => errors.push(e.message))
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
await page.goto(base)
await page.evaluate(() => localStorage.clear())
await page.reload()
await page.waitForTimeout(800)
await page.screenshot({ path: `${out}/01-title.png` })
await page.getByRole('button', { name: 'Escolher profissão' }).click()
await page.waitForTimeout(600)
await page.screenshot({ path: `${out}/02-select.png`, fullPage: true })
for (const prof of ['garcom', 'caixa', 'programador']) {
  await page.locator(`[data-profession="${prof}"]`).click()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${out}/03-briefing-${prof}.png`, fullPage: true })
  await page.getByRole('button', { name: 'Bater o ponto' }).click()
  await page.waitForTimeout(700)
  await page.screenshot({ path: `${out}/04-scene1-${prof}.png`, fullPage: true })
  for (let i = 0; i < 10; i++) {
    if (await page.locator('.dayend').isVisible()) {
      await page.screenshot({ path: `${out}/05-break-${prof}.png`, fullPage: true })
      await page.getByRole('button', { name: 'Voltar ao trabalho' }).click()
    }
    if (await page.locator('.reveal').isVisible()) break
    await page.locator('.choice').first().click()
    if (i === 2) await page.screenshot({ path: `${out}/06-outcome-${prof}.png`, fullPage: true })
    await page.locator('.outcome .btn--primary').click()
    await page.waitForTimeout(250)
    if (i === 6) await page.screenshot({ path: `${out}/07-scene-${prof}.png`, fullPage: true })
  }
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${out}/08-reveal-${prof}.png` })
  await page.getByRole('button', { name: 'Ver meu resultado' }).click()
  await page.waitForTimeout(1200)
  await page.screenshot({ path: `${out}/09-results-${prof}.png`, fullPage: true })
  await page.getByRole('button', { name: 'Tentar outra profissão' }).first().click()
  await page.waitForTimeout(500)
}
await page.screenshot({ path: `${out}/10-select-records.png`, fullPage: true })
console.log('errors:', errors)
console.log('scrollWidth', await page.evaluate(() => document.documentElement.scrollWidth))
await browser.close()

// Gera public/og.png e ícones PNG a partir da página auxiliar promo/og.html.
// Uso: npx tsx scripts/make-assets.ts [baseUrl do servidor de desenvolvimento]
import { chromium } from '@playwright/test'

const BASE = process.argv[2] ?? 'http://localhost:5179'
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(`${BASE}/promo/og.html?m=og`)
await page.waitForTimeout(1500)
await page.screenshot({ path: 'public/og.png', clip: { x: 0, y: 0, width: 1200, height: 630 } })
for (const [s, file] of [
  [32, 'favicon-32.png'],
  [180, 'apple-touch-icon.png'],
  [512, 'icon-512.png'],
] as const) {
  await page.setViewportSize({ width: s, height: s })
  await page.goto(`${BASE}/promo/og.html?m=icon&s=${s}`)
  await page.waitForTimeout(500)
  await page.screenshot({ path: `public/${file}`, clip: { x: 0, y: 0, width: s, height: s } })
}
await browser.close()
console.log('ok')

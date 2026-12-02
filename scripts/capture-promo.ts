// Gera capturas reais do jogo para o vídeo de divulgação (Instagram/TikTok).
// Uso: npx tsx scripts/capture-promo.ts [baseUrl]   (com o jogo rodando em dev ou preview)
// Saída: promo/capturas/*.png — fora do bundle de produção.
import { chromium, type Page } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { findPath } from '../tests/helpers'

const BASE = process.argv[2] ?? 'http://localhost:5179'
const OUT = 'promo/capturas'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()

async function phone(scale = 3) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: scale,
    isMobile: true,
    hasTouch: true,
    locale: 'pt-BR',
  })
  const page = await ctx.newPage()
  return { ctx, page }
}

async function start(page: Page, name = 'Você') {
  await page.goto(BASE)
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.getByRole('button', { name: 'Iniciar expediente' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('textbox').fill(name)
  await page.getByRole('button', { name: 'Pendurar o crachá' }).click()
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('button', { name: 'Bater o ponto' }).click()
}

async function play(page: Page, path: string[]) {
  for (const id of path) {
    await page.waitForSelector('.choice:not([disabled]), .dayend, .reveal')
    if (await page.locator('.dayend').isVisible()) await page.getByRole('button', { name: /^Começar / }).click()
    if (await page.locator('.reveal').isVisible()) return
    await page.locator(`.choice[data-choice="${id}"]`).click()
    await page.locator('.outcome .btn--primary').click()
  }
  await page.waitForSelector('.choice:not([disabled]), .dayend, .reveal')
}

const shot = (page: Page, name: string, fullPage = false) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage })

// 1. Tela inicial
{
  const { ctx, page } = await phone()
  await page.goto(BASE)
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.waitForTimeout(1800)
  await shot(page, '01-tela-inicial')
  // 2. Personagens
  await page.getByRole('button', { name: 'Iniciar expediente' }).click()
  await page.waitForTimeout(500)
  await shot(page, '02a-contratacao')
  await page.getByRole('button', { name: 'Continuar' }).click()
  await page.getByRole('textbox').fill('Você')
  await page.getByRole('button', { name: 'Pendurar o crachá' }).click()
  await page.waitForTimeout(1200)
  await shot(page, '02-personagens')
  await ctx.close()
}

// 3–5. Decisão difícil, consequência inesperada e perda de confiança do chefe
{
  const { ctx, page } = await phone()
  await start(page)
  await play(page, ['a', 'a', 'a', 'b', 'b', 'a', 'c', 'a', 'a', 'a', 'a'])
  await page.waitForTimeout(1600)
  await shot(page, '03-decisao-dificil-22h47')
  await page.locator('.choice[data-choice="c"]').click()
  await page.locator('.outcome .btn--primary').click()
  await page.waitForTimeout(1800)
  await page.evaluate(() => window.scrollTo(0, 0))
  await shot(page, '04-consequencia-inesperada')
  await page.locator('.choice[data-choice="c"]').click() // "É impossível." → chefe -10
  await page.waitForTimeout(1400)
  await shot(page, '05-perda-de-confianca-do-chefe')
  await ctx.close()
}

// 6. Demissão
{
  const { ctx, page } = await phone()
  await start(page)
  await play(page, findPath('demitido')!)
  await page.waitForTimeout(400)
  await shot(page, '06a-demissao-antes-do-carimbo')
  await page.waitForTimeout(2600)
  await shot(page, '06-tela-de-demissao')
  await ctx.close()
}

// 7–8. Promoção e resultado compartilhável
{
  const { ctx, page } = await phone()
  await start(page, 'Você')
  await play(page, findPath('promovido')!)
  await page.waitForTimeout(3200)
  await shot(page, '07-tela-de-promocao')
  await page.getByRole('button', { name: 'Ver meu resultado' }).click()
  await page.waitForTimeout(900)
  await shot(page, '08a-resultado-topo')
  await page.locator('#compartilhar').scrollIntoViewIfNeeded()
  await page.waitForTimeout(1200)
  await shot(page, '08-resultado-compartilhavel')
  const src = await page.getByRole('img', { name: /Card do resultado/ }).getAttribute('src')
  const b64 = await page.evaluate(async (u) => {
    const blob = await (await fetch(u!)).blob()
    return await new Promise<string>((r) => {
      const fr = new FileReader()
      fr.onload = () => r(String(fr.result).split(',')[1])
      fr.readAsDataURL(blob)
    })
  }, src)
  const { writeFileSync } = await import('node:fs')
  writeFileSync(`${OUT}/08b-card-1080x1350.png`, Buffer.from(b64, 'base64'))
  await shot(page, '09-resultado-pagina-inteira', true)
  await ctx.close()
}

// Extras: outros finais e desktop
for (const ending of ['funcionario-do-mes', 'efetivado', 'ultima-chance', 'esgotado'] as const) {
  const { ctx, page } = await phone(2)
  await start(page)
  await play(page, findPath(ending)!)
  await page.waitForTimeout(3000)
  await shot(page, `extra-final-${ending}`)
  await page.getByRole('button', { name: 'Ver meu resultado' }).click()
  await page.waitForTimeout(600)
  await shot(page, `extra-resultado-${ending}`)
  await ctx.close()
}
{
  const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 }, locale: 'pt-BR' })
  const page = await ctx.newPage()
  await start(page)
  await play(page, ['a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a', 'a'])
  await page.waitForTimeout(1500)
  await shot(page, 'extra-desktop-rh')
  await ctx.close()
}

await browser.close()
console.log('capturas salvas em', OUT)

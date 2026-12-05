// Gera capturas reais do jogo para o vídeo de divulgação (Instagram/TikTok).
// Uso: npx tsx scripts/capture-promo.ts [baseUrl]   (com o jogo rodando em dev ou preview)
// Saída: promo/capturas/*.png — fora do bundle de produção.
import { chromium, type Page } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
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

async function start(page: Page, profession: 'programador' | 'garcom' | 'caixa', name = 'Você') {
  await page.goto(BASE)
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.getByRole('button', { name: 'Escolher profissão' }).click()
  await page.locator(`[data-profession="${profession}"]`).click()
  await page.getByRole('textbox').fill(name)
  await page.getByRole('button', { name: 'Bater o ponto' }).click()
}

async function play(page: Page, path: string[]) {
  for (const id of path) {
    await page.waitForSelector('.choice:not([disabled]), .dayend, .reveal')
    if (await page.locator('.dayend').isVisible()) await page.getByRole('button', { name: 'Voltar ao trabalho' }).click()
    if (await page.locator('.reveal').isVisible()) return
    await page.locator(`.choice[data-choice="${id}"]`).click()
    await page.locator('.outcome .btn--primary').click()
  }
  await page.waitForSelector('.choice:not([disabled]), .dayend, .reveal')
}

const shot = (page: Page, name: string, fullPage = false) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage })

// 1–2. Tela inicial e escolha de profissão
{
  const { ctx, page } = await phone()
  await page.goto(BASE)
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.waitForTimeout(1800)
  await shot(page, '01-tela-inicial')
  await page.getByRole('button', { name: 'Escolher profissão' }).click()
  await page.waitForTimeout(900)
  await shot(page, '02-escolha-de-profissao')
  for (const prof of ['programador', 'garcom', 'caixa'] as const) {
    await page.locator(`[data-profession="${prof}"]`).click()
    await page.waitForTimeout(900)
    await shot(page, `02-personagens-${prof}`)
    await page.getByRole('button', { name: 'Trocar' }).click()
    await page.waitForTimeout(400)
  }
  await ctx.close()
}

// 3–5. Decisão difícil, consequência inesperada e perda de confiança do chefe (garçom)
{
  const { ctx, page } = await phone()
  await start(page, 'garcom')
  await page.waitForTimeout(1400)
  await shot(page, '03-decisao-dificil-garcom')
  await play(page, ['b', 'a', 'a'])
  await page.waitForTimeout(1600)
  await page.evaluate(() => window.scrollTo(0, 0))
  await shot(page, '04-consequencia-inesperada')
  await page.locator('.choice[data-choice="b"]').click() // "Isso É bem passado." → chefe e cliente despencam
  await page.waitForTimeout(1400)
  await shot(page, '05-perda-de-confianca')
  await ctx.close()
}

// 6. Demissão (caixa)
{
  const { ctx, page } = await phone()
  await start(page, 'caixa')
  await play(page, findPath('demitido', 'caixa')!)
  await page.waitForTimeout(400)
  await shot(page, '06a-demissao-antes-do-carimbo')
  await page.waitForTimeout(2600)
  await shot(page, '06-tela-de-demissao')
  await ctx.close()
}

// 7–8. Promoção e resultado compartilhável (programador)
{
  const { ctx, page } = await phone()
  await start(page, 'programador')
  await play(page, findPath('promovido', 'programador')!)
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
  writeFileSync(`${OUT}/08b-card-1080x1350.png`, Buffer.from(b64, 'base64'))
  await ctx.close()
}

// Extras: outros finais
for (const [prof, ending] of [
  ['garcom', 'sobreviveu'],
  ['caixa', 'esgotado'],
  ['garcom', 'promovido'],
] as const) {
  const { ctx, page } = await phone(2)
  await start(page, prof)
  await play(page, findPath(ending, prof)!)
  await page.waitForTimeout(3000)
  await shot(page, `extra-final-${prof}-${ending}`)
  await ctx.close()
}

await browser.close()
console.log('capturas salvas em', OUT)

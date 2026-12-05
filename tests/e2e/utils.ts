import { expect, type Page } from '@playwright/test'
import type { ProfessionId } from '../../src/engine/types'

/** Do início até a primeira decisão da profissão escolhida. */
export async function freshStart(page: Page, profession: ProfessionId = 'programador', name = 'Teste') {
  await page.goto('/')
  await page.evaluate(() => localStorage.clear())
  await page.reload()
  await page.getByRole('button', { name: 'Escolher profissão' }).click()
  await page.locator(`[data-profession="${profession}"]`).click()
  await page.getByRole('textbox').fill(name)
  await page.getByRole('button', { name: 'Bater o ponto' }).click()
  await expect(page.locator('.choice').first()).toBeVisible()
}

const READY = '.choice:not([disabled]), .dayend, .reveal'

/** Joga pela interface seguindo a sequência de alternativas. */
export async function playPathUI(page: Page, path: string[]) {
  for (const id of path) {
    await page.waitForSelector(READY)
    if (await page.locator('.dayend').isVisible()) await page.getByRole('button', { name: 'Voltar ao trabalho' }).click()
    if (await page.locator('.reveal').isVisible()) return
    await page.locator(`.choice[data-choice="${id}"]`).click()
    await page.locator('.outcome .btn--primary').click()
  }
  await page.waitForSelector(READY)
}

export async function savedState(page: Page) {
  return page.evaluate(() => JSON.parse(localStorage.getItem('nao-seja-demitido:save') ?? 'null')?.state)
}

export async function noHorizontalScroll(page: Page) {
  const { sw, cw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
  expect(sw, 'rolagem horizontal').toBeLessThanOrEqual(cw)
}

import { expect, test } from '@playwright/test'
import { freshStart, playPathUI } from './utils'

// Roda também no WebKit (motor do Safari e dos navegadores internos do iPhone).
test('tela inicial, escolha de profissão e primeiras decisões funcionam', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await expect(page.getByRole('img', { name: 'Não seja demitido!' })).toBeVisible()
  await expect(page.getByText('3 profissões. 10 decisões. 1 emprego.')).toBeVisible()
  await page.getByRole('button', { name: 'Como jogar' }).click()
  await expect(page.getByRole('heading', { name: 'Como jogar' })).toBeVisible()
  await freshStart(page, 'garcom')
  await playPathUI(page, ['a', 'c'])
  await expect(page.getByRole('heading', { level: 1, name: 'Excursão sem reserva' })).toBeVisible()
  expect(errors).toEqual([])
})

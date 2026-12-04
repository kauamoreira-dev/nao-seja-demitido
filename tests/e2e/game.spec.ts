import { expect, test } from '@playwright/test'
import { ENDINGS } from '../../src/content/endings'
import type { EndingId } from '../../src/engine/types'
import { STRATEGIES, findPath, play } from '../helpers'
import { freshStart, playPathUI, savedState } from './utils'

test.describe('fluxo completo', () => {
  test('partida inteira com boas práticas: 5 dias, 25 decisões, resultado e card', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await freshStart(page, 'Kauã')
    const { path } = play(STRATEGIES['boa prática'])
    let dayEnds = 0
    for (const id of path) {
      await page.waitForSelector('.choice:not([disabled]), .dayend, .reveal')
      if (await page.locator('.dayend').isVisible()) {
        dayEnds++
        await expect(page.getByRole('heading', { name: 'Fim do expediente' })).toBeVisible()
        await page.getByRole('button', { name: /^Começar / }).click()
      }
      await page.locator(`.choice[data-choice="${id}"]`).click()
      await expect(page.locator('.outcome-text')).toBeVisible()
      await page.locator('.outcome .btn--primary').click()
    }
    expect(dayEnds).toBe(4)
    await expect(page.locator('.reveal')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1, name: 'Funcionário do mês' })).toBeVisible()
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await expect(page.getByRole('heading', { name: 'Resumo da semana' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Suas decisões, uma por uma' })).toBeVisible()
    await expect(page.getByRole('heading', { name: 'O que essa semana ensina' })).toBeVisible()
    await expect(page.getByText('25 de 25')).toBeVisible()
    // card compartilhável gerado como imagem
    const img = page.getByRole('img', { name: /Card do resultado/ })
    await expect(img).toBeVisible()
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1080)
    expect(errors).toEqual([])
  })

  for (const ending of Object.keys(ENDINGS) as EndingId[]) {
    test(`final alcançável pela interface: ${ending}`, async ({ page }) => {
      const path = findPath(ending)
      expect(path).not.toBeNull()
      await freshStart(page)
      await playPathUI(page, path!)
      await expect(page.locator('.reveal')).toBeVisible()
      await expect(page.getByRole('heading', { level: 1, name: ENDINGS[ending].title })).toBeVisible()
      expect((await savedState(page)).ending).toBe(ending)
    })
  }

  test('demissão antecipada mostra a sequência de demissão', async ({ page }) => {
    const { path, state } = play(STRATEGIES['agradar o chefe'])
    expect(state.history.length).toBeLessThan(25)
    await freshStart(page)
    await playPathUI(page, path)
    await expect(page.locator('.reveal--demitido')).toBeVisible()
    await expect(page.getByText(/A semana acabou mais cedo/)).toBeVisible()
    await expect(page.locator('.reveal-reason')).toBeVisible()
    await expect(page.getByRole('img', { name: /carimbado: DEMITIDO/ })).toBeVisible()
  })
})

test.describe('salvamento', () => {
  test('recupera a partida depois de recarregar a página', async ({ page }) => {
    await freshStart(page, 'Lia')
    await playPathUI(page, ['a', 'a', 'a'])
    const before = await savedState(page)
    expect(before.history).toHaveLength(3)
    await page.reload()
    await expect(page.getByRole('button', { name: 'Continuar partida' })).toBeVisible()
    await page.getByRole('button', { name: 'Continuar partida' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'O orçamento limitado' })).toBeVisible()
    await expect(page.getByLabel(/Confiança do chefe: \d+ de 100/)).toHaveAttribute('aria-label', new RegExp(`${before.stats.chefe} de 100`))
  })

  test('save corrompido não quebra o jogo', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto('/')
    await page.evaluate(() => localStorage.setItem('nao-seja-demitido:save', '{"version":1,"state":{"stats":"lol"}}'))
    await page.reload()
    await expect(page.getByRole('button', { name: 'Iniciar expediente' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Continuar partida' })).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test('pausar volta ao início e continuar retoma no mesmo ponto', async ({ page }) => {
    await freshStart(page)
    await playPathUI(page, ['b'])
    await page.getByRole('button', { name: 'Pausar' }).click()
    await page.getByRole('button', { name: 'Continuar partida' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'O pedido confuso' })).toBeVisible()
  })
})

test.describe('robustez da decisão', () => {
  test('duplo clique em uma alternativa conta uma única decisão', async ({ page }) => {
    await freshStart(page)
    await page.locator('.choice[data-choice="b"]').dblclick()
    await expect(page.locator('.outcome-text')).toBeVisible()
    const s = await savedState(page)
    expect(s.history).toHaveLength(1)
    expect(s.stats.chefe).toBe(78)
  })

  test('teclado: 1, 2 e 3 escolhem; Enter continua', async ({ page }) => {
    await freshStart(page)
    await page.keyboard.press('3')
    await expect(page.locator('.outcome-text')).toBeVisible()
    await expect(page.locator('.outcome .btn--primary')).toBeFocused()
    await page.keyboard.press('Enter')
    await expect(page.getByRole('heading', { level: 1, name: 'O pedido confuso' })).toBeVisible()
    expect((await savedState(page)).history[0].choiceId).toBe('c')
  })

  test('jogar novamente reinicia com indicadores iniciais', async ({ page }) => {
    await freshStart(page)
    await playPathUI(page, play(STRATEGIES['agradar o chefe']).path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await page.getByRole('button', { name: 'Jogar novamente' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Seu primeiro projeto' })).toBeVisible()
    const s = await savedState(page)
    expect(s.stats).toEqual({ chefe: 70, cliente: 70, qualidade: 70, energia: 100 })
    expect(s.history).toHaveLength(0)
  })
})

test.describe('consequências na interface', () => {
  test('uma escolha de segunda-feira volta como consequência na quarta', async ({ page }) => {
    await freshStart(page)
    // situação 4 "b" (dar um jeito no orçamento) → consequência na situação 13
    await playPathUI(page, ['a', 'a', 'a', 'b', 'b', 'a', 'c', 'a', 'a', 'a', 'a', 'c'])
    await expect(page.getByRole('heading', { level: 1, name: 'O prazo impossível' })).toBeVisible()
    await expect(page.getByText('Consequência da situação 4')).toBeVisible()
  })
})

test.describe('áudio e compartilhamento', () => {
  test('nenhum áudio é criado antes da primeira interação', async ({ page }) => {
    await page.addInitScript(() => {
      ;(window as unknown as { __ac: number }).__ac = 0
      const Orig = window.AudioContext
      window.AudioContext = class extends Orig {
        constructor() {
          super()
          ;(window as unknown as { __ac: number }).__ac++
        }
      }
    })
    await page.goto('/')
    await page.waitForTimeout(800)
    expect(await page.evaluate(() => (window as unknown as { __ac: number }).__ac)).toBe(0)
    await page.getByRole('button', { name: 'Iniciar expediente' }).click()
    expect(await page.evaluate(() => (window as unknown as { __ac: number }).__ac)).toBe(1)
  })

  test('sem Web Share, "Compartilhar" copia o link; "Copiar link" funciona', async ({ page, context, baseURL }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { value: undefined, configurable: true })
      Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true })
    })
    await freshStart(page)
    await playPathUI(page, play(STRATEGIES['agradar o chefe']).path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await page.getByRole('button', { name: 'Compartilhar resultado' }).click()
    await expect(page.locator('.share-feedback')).toContainText('Copiamos o texto com o link')
    await page.getByRole('button', { name: 'Copiar link' }).click()
    await expect(page.locator('.share-feedback')).toHaveText('Link copiado!')
    // O link copiado é o endereço de onde o jogo está rodando (localhost nos testes, o domínio em produção).
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(new URL('/', baseURL).href)
  })

  test('com Web Share, compartilha o card como arquivo', async ({ page }) => {
    await page.addInitScript(() => {
      const w = window as unknown as { __shared: unknown[] }
      w.__shared = []
      Object.defineProperty(navigator, 'canShare', { value: () => true, configurable: true })
      Object.defineProperty(navigator, 'share', {
        value: (d: { files?: File[] }) => {
          w.__shared.push({ files: d.files?.map((f) => f.name) })
          return Promise.resolve()
        },
        configurable: true,
      })
    })
    await freshStart(page)
    await playPathUI(page, play(STRATEGIES['agradar o chefe']).path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await expect(page.getByRole('img', { name: /Card do resultado/ })).toBeVisible()
    await page.getByRole('button', { name: 'Compartilhar resultado' }).click()
    await expect(page.locator('.share-feedback')).toHaveText('Card compartilhado!')
    expect(await page.evaluate(() => (window as unknown as { __shared: unknown[] }).__shared)).toEqual([
      { files: ['nao-seja-demitido-resultado.png'] },
    ])
  })

  test('"Salvar imagem" baixa o PNG do card', async ({ page }) => {
    await freshStart(page)
    await playPathUI(page, play(STRATEGIES['agradar o chefe']).path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await expect(page.getByRole('img', { name: /Card do resultado/ })).toBeVisible()
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar imagem' }).click()])
    expect(download.suggestedFilename()).toBe('nao-seja-demitido-resultado.png')
  })
})

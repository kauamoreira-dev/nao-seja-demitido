import { expect, test } from '@playwright/test'
import { ENDINGS } from '../../src/content/endings'
import { getProfession } from '../../src/content/professions'
import { ENDING_IDS, PROFESSION_IDS, STRATEGIES, findPath, play } from '../helpers'
import { freshStart, playPathUI, savedState } from './utils'

test.describe('cada profissão do começo ao fim', () => {
  for (const prof of PROFESSION_IDS) {
    const pack = getProfession(prof)
    test(`${pack.name}: 10 decisões, intervalo, resultado e card`, async ({ page }) => {
      const errors: string[] = []
      page.on('pageerror', (e) => errors.push(e.message))
      await freshStart(page, prof, 'Kauã')
      await expect(page.locator('.job-chip')).toHaveText(pack.name)
      const { path } = play(STRATEGIES['boa prática'], prof)
      let breaks = 0
      for (const id of path) {
        await page.waitForSelector('.choice:not([disabled]), .dayend, .reveal')
        if (await page.locator('.dayend').isVisible()) {
          breaks++
          await expect(page.getByRole('heading', { name: pack.breakName })).toBeVisible()
          await page.getByRole('button', { name: 'Voltar ao trabalho' }).click()
        }
        // Todas as cenas mostram o protagonista ilustrado.
        await expect(page.locator('.scene-art .fig--hero')).toBeVisible()
        await page.locator(`.choice[data-choice="${id}"]`).click()
        await expect(page.locator('.outcome-text')).toBeVisible()
        await page.locator('.outcome .btn--primary').click()
      }
      expect(breaks).toBe(1)
      await expect(page.getByRole('heading', { level: 1, name: 'Promovido' })).toBeVisible()
      await page.getByRole('button', { name: 'Ver meu resultado' }).click()
      await expect(page.getByText(pack.endings.promovido.message)).toBeVisible()
      await expect(page.getByText('10 de 10')).toBeVisible()
      const img = page.getByRole('img', { name: /Card do resultado/ })
      await expect(img).toBeVisible()
      expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBe(1080)
      expect(errors).toEqual([])
    })

    for (const ending of ENDING_IDS) {
      test(`${pack.name}: final "${ending}" alcançável pela interface`, async ({ page }) => {
        const path = findPath(ending, prof)
        expect(path).not.toBeNull()
        await freshStart(page, prof)
        await playPathUI(page, path!)
        await expect(page.getByRole('heading', { level: 1, name: ENDINGS[ending].title })).toBeVisible()
        expect((await savedState(page)).ending).toBe(ending)
      })
    }
  }
})

test.describe('replay', () => {
  test('"Tentar outra profissão" volta à escolha mostrando o melhor resultado', async ({ page }) => {
    await freshStart(page, 'garcom')
    await playPathUI(page, play(STRATEGIES['boa prática'], 'garcom').path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await page.getByRole('button', { name: 'Tentar outra profissão' }).first().click()
    await expect(page.getByRole('heading', { name: 'Qual vai ser o seu emprego?' })).toBeVisible()
    await expect(page.locator('[data-profession="garcom"] .job-best')).toContainText('PROMOVIDO')
    await expect(page.getByText('1 de 3 profissões jogadas')).toBeVisible()
    await page.locator('[data-profession="caixa"]').click()
    await expect(page.getByRole('heading', { level: 1, name: 'Operador de caixa' })).toBeVisible()
  })

  test('"Jogar novamente" reinicia a mesma profissão com indicadores iniciais', async ({ page }) => {
    await freshStart(page, 'caixa')
    await playPathUI(page, play(STRATEGIES['só atalhos'], 'caixa').path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await page.getByRole('button', { name: 'Jogar novamente' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Abrindo o caixa' })).toBeVisible()
    const s = await savedState(page)
    expect(s.professionId).toBe('caixa')
    expect(s.stats).toEqual({ chefe: 70, cliente: 70, qualidade: 70, energia: 80 })
    expect(s.history).toHaveLength(0)
  })
})

test.describe('salvamento', () => {
  test('recupera a partida depois de recarregar a página', async ({ page }) => {
    await freshStart(page, 'garcom', 'Lia')
    await playPathUI(page, ['a', 'a', 'a'])
    const before = await savedState(page)
    expect(before.history).toHaveLength(3)
    await page.reload()
    await page.getByRole('button', { name: 'Continuar partida' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'Bem passado. Bem. Passado.' })).toBeVisible()
    await expect(page.locator('.job-chip')).toHaveText('Garçom')
    await expect(page.getByLabel(/Confiança do chefe: \d+ de 100/)).toHaveAttribute('aria-label', new RegExp(`${before.stats.chefe} de 100`))
  })

  test('save corrompido ou da versão antiga não quebra o jogo', async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto('/')
    await page.evaluate(() => localStorage.setItem('nao-seja-demitido:save', '{"version":1,"state":{"stats":"lol","status":"dayEnd"}}'))
    await page.reload()
    await expect(page.getByRole('button', { name: 'Escolher profissão' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Continuar partida' })).toHaveCount(0)
    expect(errors).toEqual([])
  })

  test('pausar volta ao início e continuar retoma no mesmo ponto', async ({ page }) => {
    await freshStart(page, 'caixa')
    await playPathUI(page, ['b'])
    await page.getByRole('button', { name: 'Pausar' }).click()
    await page.getByRole('button', { name: 'Continuar partida' }).click()
    await expect(page.getByRole('heading', { level: 1, name: 'A melancia sem código' })).toBeVisible()
  })
})

test.describe('robustez da decisão', () => {
  test('duplo clique em uma alternativa conta uma única decisão', async ({ page }) => {
    await freshStart(page, 'caixa')
    await page.locator('.choice[data-choice="a"]').dblclick()
    await expect(page.locator('.outcome-text')).toBeVisible()
    const s = await savedState(page)
    expect(s.history).toHaveLength(1)
    expect(s.stats.qualidade).toBe(78)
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
})

test.describe('consequências na interface', () => {
  test('garçom: o "de sempre" sem confirmar volta como prato errado', async ({ page }) => {
    await freshStart(page, 'garcom')
    await playPathUI(page, ['b', 'a', 'a'])
    await expect(page.getByRole('heading', { level: 1, name: 'Bem passado. Bem. Passado.' })).toBeVisible()
    await expect(page.getByText('Consequência da decisão 1')).toBeVisible()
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
    await page.getByRole('button', { name: 'Escolher profissão' }).click()
    expect(await page.evaluate(() => (window as unknown as { __ac: number }).__ac)).toBe(1)
  })

  test('sem Web Share, "Compartilhar" copia o link; "Copiar link" funciona', async ({ page, context, baseURL }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'])
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'share', { value: undefined, configurable: true })
      Object.defineProperty(navigator, 'canShare', { value: undefined, configurable: true })
    })
    await freshStart(page, 'garcom')
    await playPathUI(page, play(STRATEGIES['só atalhos'], 'garcom').path)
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
        value: (d: { files?: File[]; text?: string }) => {
          w.__shared.push({ files: d.files?.map((f) => f.name), text: d.text })
          return Promise.resolve()
        },
        configurable: true,
      })
    })
    await freshStart(page, 'caixa')
    await playPathUI(page, play(STRATEGIES['boa prática'], 'caixa').path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await expect(page.getByRole('img', { name: /Card do resultado/ })).toBeVisible()
    await page.getByRole('button', { name: 'Compartilhar resultado' }).click()
    await expect(page.locator('.share-feedback')).toHaveText('Card compartilhado!')
    const shared = await page.evaluate(() => (window as unknown as { __shared: { files: string[]; text: string }[] }).__shared)
    expect(shared[0].files).toEqual(['nao-seja-demitido-resultado.png'])
    expect(shared[0].text).toContain('fiscal de caixa')
  })

  test('"Salvar imagem" baixa o PNG do card', async ({ page }) => {
    await freshStart(page, 'programador')
    await playPathUI(page, play(STRATEGIES['agradar o chefe'], 'programador').path)
    await page.getByRole('button', { name: 'Ver meu resultado' }).click()
    await expect(page.getByRole('img', { name: /Card do resultado/ })).toBeVisible()
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Salvar imagem' }).click()])
    expect(download.suggestedFilename()).toBe('nao-seja-demitido-resultado.png')
  })
})

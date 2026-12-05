// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { buildShareText, copyText, isInAppBrowser, shareResult } from '../../src/share/share'

const setNav = (props: Record<string, unknown>) => {
  for (const [k, v] of Object.entries(props)) Object.defineProperty(navigator, k, { value: v, configurable: true, writable: true })
}

afterEach(() => {
  setNav({ share: undefined, canShare: undefined, clipboard: undefined })
  vi.restoreAllMocks()
})

const file = () => new File(['x'], 'card.png', { type: 'image/png' })

describe('compartilhamento', () => {
  it('usa Web Share com o arquivo do card quando suportado', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    setNav({ share, canShare: () => true })
    expect(await shareResult({ text: 'oi', url: 'https://x.dev', file: file() })).toBe('shared-file')
    expect(share.mock.calls[0][0].files).toHaveLength(1)
  })

  it('compartilha só o link quando arquivos não são suportados', async () => {
    const share = vi.fn().mockResolvedValue(undefined)
    setNav({ share, canShare: () => false })
    expect(await shareResult({ text: 'oi', url: 'https://x.dev', file: file() })).toBe('shared-link')
    expect(share.mock.calls[0][0]).toMatchObject({ url: 'https://x.dev' })
  })

  it('cancelar a janela de compartilhar não é erro', async () => {
    setNav({ share: vi.fn().mockRejectedValue(Object.assign(new Error('x'), { name: 'AbortError' })), canShare: () => false })
    expect(await shareResult({ text: 'oi', url: 'u' })).toBe('cancelled')
  })

  it('sem Web Share, copia texto e link para a área de transferência', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setNav({ clipboard: { writeText } })
    expect(await shareResult({ text: 'oi', url: 'https://x.dev' })).toBe('copied')
    expect(writeText).toHaveBeenCalledWith('oi https://x.dev')
  })

  it('se o navegador bloquear o share (navegador interno), cai para a cópia', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    setNav({ share: vi.fn().mockRejectedValue(new Error('NotAllowed')), canShare: () => false, clipboard: { writeText } })
    expect(await shareResult({ text: 'oi', url: 'u' })).toBe('copied')
  })

  it('sem área de transferência moderna, usa o método antigo; se falhar, avisa', async () => {
    ;(document as unknown as { execCommand: () => boolean }).execCommand = () => true
    expect(await copyText('abc')).toBe(true)
    ;(document as unknown as { execCommand: () => boolean }).execCommand = () => false
    expect(await shareResult({ text: 'oi', url: 'u' })).toBe('unsupported')
  })

  it('detecta navegadores internos do Instagram e TikTok', () => {
    expect(isInAppBrowser('Mozilla/5.0 (iPhone) Instagram 300.0')).toBe(true)
    expect(isInAppBrowser('Mozilla/5.0 (Linux; Android) musical_ly_2023')).toBe(true)
    expect(isInAppBrowser('Mozilla/5.0 (Windows NT 10.0) Chrome/120')).toBe(false)
  })

  it('o texto de compartilhamento traz resultado, desempenho e convite', () => {
    const t = buildShareText('Fui PROMOVIDO na primeira semana.', 78)
    expect(t).toContain('PROMOVIDO')
    expect(t).toContain('78/100')
    expect(t).toContain('Qual profissão você aguenta?')
  })
})

// Compartilhamento com camadas de alternativa:
// Web Share com arquivo → Web Share só com link → área de transferência → seleção manual.

export const GAME_TITLE = 'NÃO SEJA DEMITIDO!'
export const SLOGAN = '25 decisões. 5 dias. 1 emprego.'

export function gameUrl(): string {
  if (typeof window === 'undefined') return ''
  return `${window.location.origin}${window.location.pathname}`.replace(/index\.html$/, '')
}

export function buildShareText(line: string, perf: number): string {
  return `${line} Desempenho: ${perf}/100 no ${GAME_TITLE} — ${SLOGAN} Você sobrevive à primeira semana?`
}

export type ShareResult = 'shared-file' | 'shared-link' | 'copied' | 'cancelled' | 'unsupported'

export async function shareResult(opts: { text: string; url: string; file?: File | null }): Promise<ShareResult> {
  const nav = typeof navigator !== 'undefined' ? navigator : undefined
  try {
    if (opts.file && nav?.canShare?.({ files: [opts.file] })) {
      await nav.share({ files: [opts.file], title: GAME_TITLE, text: `${opts.text} ${opts.url}` })
      return 'shared-file'
    }
    if (nav?.share) {
      await nav.share({ title: GAME_TITLE, text: opts.text, url: opts.url })
      return 'shared-link'
    }
  } catch (err) {
    if ((err as DOMException)?.name === 'AbortError') return 'cancelled'
    // Outros erros (ex.: navegador interno bloqueando) caem para a cópia de link.
  }
  return (await copyText(`${opts.text} ${opts.url}`)) ? 'copied' : 'unsupported'
}

export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    /* tenta o método antigo */
  }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  } catch {
    return false
  }
}

/** Dispara download do card. Em navegadores internos que bloqueiam download, a UI mostra a imagem para salvar pressionando. */
export function downloadBlob(blob: Blob, filename: string): boolean {
  try {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 4000)
    return true
  } catch {
    return false
  }
}

/** Navegadores internos de Instagram/TikTok/Facebook costumam bloquear download e Web Share de arquivos. */
export function isInAppBrowser(ua = typeof navigator !== 'undefined' ? navigator.userAgent : ''): boolean {
  return /Instagram|FBAN|FBAV|FB_IAB|musical_ly|Bytedance|TikTok|Line\//i.test(ua)
}

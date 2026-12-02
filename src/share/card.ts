import type { Stats } from '../engine/types'

// Card de resultado desenhado em canvas (1080×1350, formato retrato do Instagram).

export interface CardData {
  playerName: string
  endingTitle: string
  stamp: string
  tone: 'vitoria' | 'neutro' | 'derrota'
  stats: Stats
  perf: number
  url: string
  /** SVG serializado de um retrato para ilustrar o card (opcional). */
  portraitSvg?: string
}

const INK = '#171717'
const Y = '#FACC15'
const CREAM = '#F5F1E8'
const CORAL = '#FF6257'
const DISPLAY = "'Bricolage Grotesque Variable', 'Arial Black', sans-serif"
const BODY = "'Atkinson Hyperlegible', Arial, sans-serif"

function loadSvg(svg: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  })
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function fitText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, start: number, weight = 800, family = DISPLAY) {
  let size = start
  do {
    ctx.font = `${weight} ${size}px ${family}`
    if (ctx.measureText(text).width <= maxWidth) break
    size -= 4
  } while (size > 20)
  return size
}

export async function renderCard(d: CardData): Promise<HTMLCanvasElement> {
  const W = 1080
  const H = 1350
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  try {
    await Promise.all([
      document.fonts?.load(`800 100px 'Bricolage Grotesque Variable'`),
      document.fonts?.load(`400 40px 'Atkinson Hyperlegible'`),
      document.fonts?.load(`700 40px 'Atkinson Hyperlegible'`),
    ])
  } catch {
    /* fontes do sistema como alternativa */
  }

  // Fundo creme com pontilhado sutil
  ctx.fillStyle = CREAM
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = 'rgba(23,23,23,0.06)'
  for (let y = 300; y < H - 200; y += 28) for (let x = 14; x < W; x += 28) ctx.fillRect(x, y, 3, 3)

  // Faixa superior: logo
  ctx.fillStyle = INK
  ctx.fillRect(0, 0, W, 300)
  ctx.fillStyle = CREAM
  ctx.font = `800 64px ${DISPLAY}`
  ctx.textBaseline = 'alphabetic'
  ctx.fillText('NÃO SEJA', 64, 118)
  ctx.fillStyle = Y
  const sz = fitText(ctx, 'DEMITIDO!', W - 128, 150)
  ctx.font = `800 ${sz}px ${DISPLAY}`
  ctx.fillText('DEMITIDO!', 60, 250)

  // Retrato
  if (d.portraitSvg) {
    const img = await loadSvg(d.portraitSvg)
    if (img) {
      ctx.save()
      ctx.fillStyle = d.tone === 'derrota' ? CORAL : Y
      ctx.beginPath()
      ctx.arc(850, 560, 170, 0, Math.PI * 2)
      ctx.fill()
      ctx.drawImage(img, 690, 400, 320, 320)
      ctx.restore()
    }
  }

  // Nome do jogador
  ctx.fillStyle = INK
  ctx.font = `700 40px ${BODY}`
  const who = d.playerName.trim() || 'Novato(a)'
  ctx.fillText(`${who} terminou a primeira semana como:`.slice(0, 60), 64, 380)

  // Carimbo do resultado
  ctx.save()
  ctx.translate(320, 540)
  ctx.rotate(-0.12)
  const stampColor = d.tone === 'derrota' ? CORAL : INK
  const stampSize = fitText(ctx, d.stamp, 480, 110)
  ctx.font = `800 ${stampSize}px ${DISPLAY}`
  const tw = ctx.measureText(d.stamp).width
  const bw = tw + 80
  const bh = stampSize + 60
  if (d.tone !== 'derrota') {
    ctx.fillStyle = Y
    roundRect(ctx, -bw / 2 + 12, -bh / 2 + 12, bw, bh, 18)
    ctx.fill()
  }
  ctx.lineWidth = 12
  ctx.strokeStyle = stampColor
  roundRect(ctx, -bw / 2, -bh / 2, bw, bh, 18)
  ctx.stroke()
  ctx.fillStyle = stampColor
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(d.stamp, 0, 6)
  ctx.restore()
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'

  // Indicadores
  const rows: [string, number][] = [
    ['Confiança do chefe', d.stats.chefe],
    ['Satisfação do cliente', d.stats.cliente],
    ['Qualidade do projeto', d.stats.qualidade],
    ['Energia', d.stats.energia],
  ]
  ctx.fillStyle = INK
  ctx.font = `800 46px ${DISPLAY}`
  ctx.fillText(`Desempenho: ${d.perf}/100`, 64, 730)

  let y = 820
  for (const [label, v] of rows) {
    ctx.fillStyle = INK
    ctx.font = `700 34px ${BODY}`
    ctx.fillText(label, 64, y)
    ctx.textAlign = 'right'
    ctx.font = `800 40px ${DISPLAY}`
    ctx.fillText(String(v), W - 64, y)
    ctx.textAlign = 'left'
    roundRect(ctx, 64, y + 16, W - 128, 26, 13)
    ctx.fillStyle = '#E3D9C4'
    ctx.fill()
    roundRect(ctx, 64, y + 16, Math.max(26, ((W - 128) * v) / 100), 26, 13)
    ctx.fillStyle = v < 30 ? CORAL : INK
    ctx.fill()
    y += 90
  }

  // Convite
  ctx.fillStyle = Y
  ctx.fillRect(0, H - 170, W, 170)
  ctx.fillStyle = INK
  ctx.font = `800 50px ${DISPLAY}`
  ctx.fillText('Você sobrevive à primeira semana?', 64, H - 92)
  ctx.font = `700 34px ${BODY}`
  ctx.fillText(d.url.replace(/^https?:\/\//, '').replace(/\/$/, ''), 64, H - 42)

  return canvas
}

export function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      canvas.toBlob((b) => resolve(b), 'image/png')
    } catch {
      resolve(null)
    }
  })
}

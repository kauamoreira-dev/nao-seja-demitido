// Efeitos sonoros sintetizados com Web Audio API — sem arquivos, sem download extra.
// O AudioContext só é criado após a primeira interação do usuário (política de autoplay).

export type Sfx = 'click' | 'stamp' | 'gain' | 'loss' | 'notify' | 'fired' | 'fanfare' | 'page'

let ctx: AudioContext | null = null
let enabled = true

export function setSoundEnabled(v: boolean) {
  enabled = v
}

/** Chamar dentro de um handler de clique/tecla. */
export function unlockAudio() {
  if (ctx || typeof window === 'undefined') return
  const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AC) return
  try {
    ctx = new AC()
  } catch {
    ctx = null
  }
}

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', gain = 0.12, slideTo?: number) {
  if (!ctx) return
  const t0 = ctx.currentTime + start
  const osc = ctx.createOscillator()
  const g = ctx.createGain()
  osc.type = type
  osc.frequency.setValueAtTime(freq, t0)
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur)
  g.gain.setValueAtTime(0.0001, t0)
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012)
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur)
  osc.connect(g).connect(ctx.destination)
  osc.start(t0)
  osc.stop(t0 + dur + 0.02)
}

function noise(start: number, dur: number, gain = 0.2, lowpass = 900) {
  if (!ctx) return
  const t0 = ctx.currentTime + start
  const len = Math.floor(ctx.sampleRate * dur)
  const buf = ctx.createBuffer(1, len, ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3
  const src = ctx.createBufferSource()
  src.buffer = buf
  const f = ctx.createBiquadFilter()
  f.type = 'lowpass'
  f.frequency.value = lowpass
  const g = ctx.createGain()
  g.gain.value = gain
  src.connect(f).connect(g).connect(ctx.destination)
  src.start(t0)
}

export function play(sfx: Sfx) {
  if (!enabled || !ctx) return
  if (ctx.state === 'suspended') void ctx.resume()
  switch (sfx) {
    case 'click':
      tone(520, 0, 0.06, 'triangle', 0.06)
      break
    case 'page':
      noise(0, 0.12, 0.05, 3000)
      break
    case 'stamp':
      noise(0, 0.18, 0.5, 500)
      tone(90, 0, 0.18, 'sine', 0.3, 50)
      break
    case 'gain':
      tone(660, 0, 0.1, 'triangle', 0.08)
      tone(990, 0.08, 0.14, 'triangle', 0.08)
      break
    case 'loss':
      tone(300, 0, 0.16, 'sawtooth', 0.05, 200)
      break
    case 'notify':
      tone(1046, 0, 0.09, 'sine', 0.08)
      tone(1318, 0.1, 0.12, 'sine', 0.08)
      break
    case 'fired':
      // "wah wah wah waaah" de trombone triste
      ;[392, 370, 349].forEach((f, i) => tone(f, i * 0.42, 0.38, 'sawtooth', 0.06, f * 0.97))
      tone(330, 1.26, 1.1, 'sawtooth', 0.06, 300)
      break
    case 'fanfare':
      ;[523, 659, 784].forEach((f, i) => tone(f, i * 0.12, 0.2, 'square', 0.05))
      tone(1046, 0.36, 0.5, 'square', 0.05)
      break
  }
}

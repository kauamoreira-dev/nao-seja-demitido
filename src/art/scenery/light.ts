export type Light = 'manha' | 'dia' | 'tarde' | 'noite'

/** A luz da cena vem do horário da situação. */
export function lightOf(time: string): Light {
  const h = Number(time.slice(0, 2))
  if (h >= 19 || h < 6) return 'noite'
  if (h >= 17) return 'tarde'
  if (h < 10) return 'manha'
  return 'dia'
}

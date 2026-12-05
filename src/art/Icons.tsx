import type { StatKey } from '../engine/types'

// Ícones dos indicadores: gravata (chefe), pão (cliente), engrenagem com check (qualidade),
// bateria (energia). Desenhados no mesmo traço dos personagens.

const INK = 'currentColor'

export function StatIcon({ stat, size = 22, level }: { stat: StatKey; size?: number; level?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true as const, fill: 'none', stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  switch (stat) {
    case 'chefe':
      return (
        <svg {...p}>
          <path d="M9 3h6l-1.5 3h-3z" />
          <path d="M10.5 6 8.5 16 12 21l3.5-5-2-10" />
        </svg>
      )
    case 'cliente':
      return (
        <svg {...p}>
          <path d="M4 12c0-4 4-7 8-7s8 3 8 7c0 1.2-.8 2-2 2v4a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-4c-1.2 0-2-.8-2-2Z" />
          <path d="M9 9.5 10 11M12.5 8.5 13.5 10M15.5 9.5 16.5 11" />
        </svg>
      )
    case 'qualidade':
      return (
        <svg {...p}>
          <path d="M12 2.5l2 2.2 3-.6.6 3 2.2 2-1.4 2.9 1.4 2.9-2.2 2-.6 3-3-.6-2 2.2-2-2.2-3 .6-.6-3-2.2-2 1.4-2.9L3.2 9.1l2.2-2 .6-3 3 .6z" />
          <path d="m8.5 12 2.3 2.3 4.7-4.6" />
        </svg>
      )
    case 'energia': {
      const fill = Math.max(0, Math.min(1, (level ?? 100) / 100))
      return (
        <svg {...p}>
          <rect x="3" y="7" width="16" height="10" rx="2" />
          <path d="M21 10.5v3" />
          <rect x="5" y="9" width={12 * fill} height="6" rx="1" fill="currentColor" stroke="none" />
        </svg>
      )
    }
  }
}

export function SoundIcon({ on, size = 22 }: { on: boolean; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
      {on ? <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" /> : <path d="m16 9.5 5 5M21 9.5l-5 5" />}
    </svg>
  )
}

/** Marcadores de prática usados na análise — formas diferentes, não só cores. */
export function PracticeMark({ practice }: { practice: 'boa' | 'atalho' | 'risco' }) {
  if (practice === 'boa')
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
        <circle cx="10" cy="10" r="9" fill="#171717" />
        <path d="m6 10.2 2.6 2.6L14.2 7" stroke="#FACC15" strokeWidth={2.4} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  if (practice === 'atalho')
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
        <rect x="1.5" y="1.5" width="17" height="17" rx="3" fill="#FACC15" stroke="#171717" strokeWidth={2} />
        <path d="M6 10h8" stroke="#171717" strokeWidth={2.4} strokeLinecap="round" />
      </svg>
    )
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden>
      <path d="M10 1.8 19 18H1z" fill="#FF6257" stroke="#171717" strokeWidth={2} strokeLinejoin="round" />
      <path d="M10 7.5v4.5M10 14.6v.4" stroke="#171717" strokeWidth={2.4} strokeLinecap="round" />
    </svg>
  )
}

/** Ícone de cada profissão: notebook, bandeja com cloche e caixa registradora. */
export function ProfessionIcon({ id, size = 22 }: { id: 'programador' | 'garcom' | 'caixa'; size?: number }) {
  const p = { width: size, height: size, viewBox: '0 0 24 24', 'aria-hidden': true as const, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const }
  if (id === 'programador')
    return (
      <svg {...p}>
        <rect x="4" y="5" width="16" height="11" rx="1.5" />
        <path d="M2 19h20M9 9l-2 2 2 2M15 9l2 2-2 2" />
      </svg>
    )
  if (id === 'garcom')
    return (
      <svg {...p}>
        <path d="M4 16a8 8 0 0 1 16 0z" />
        <path d="M2 19h20M12 6v2" />
        <circle cx="12" cy="5" r="1" fill="currentColor" />
      </svg>
    )
  return (
    <svg {...p}>
      <rect x="3" y="10" width="18" height="10" rx="1.5" />
      <path d="M6 10V5h8v5M17 13h1M6 16h3M11 16h3" />
    </svg>
  )
}

import { useReducedMotion } from 'motion/react'
import { useMemo } from 'react'

const COLORS = ['#FACC15', '#FF6257', '#171717', '#F5F1E8', '#3D6FB6']

/** Confete em CSS puro: 36 peças, sem canvas, leve para celulares intermediários. */
export function Confetti() {
  const reduced = useReducedMotion()
  const pieces = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: (i * 37) % 100,
        delay: (i % 9) * 0.12,
        duration: 2.4 + ((i * 13) % 10) / 10,
        color: COLORS[i % COLORS.length],
        rotate: (i * 47) % 360,
        w: 8 + (i % 3) * 4,
      })),
    [],
  )
  if (reduced) return null
  return (
    <div className="confetti" aria-hidden>
      {pieces.map((p, i) => (
        <i
          key={i}
          style={{
            left: `${p.left}%`,
            background: p.color,
            width: p.w,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        />
      ))}
    </div>
  )
}

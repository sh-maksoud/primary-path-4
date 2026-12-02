import { useMemo } from 'react'

// Lightweight CSS confetti burst (no libraries).
const COLORS = ['#f94144', '#f3722c', '#f9c74f', '#90be6d', '#43aa8b', '#577590', '#7b3fe4', '#2456d6']

export default function Confetti({ n = 70 }) {
  const bits = useMemo(
    () =>
      Array.from({ length: n }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        dur: 2.2 + Math.random() * 1.6,
        rot: Math.random() * 360,
        c: COLORS[i % COLORS.length],
        w: 6 + Math.random() * 6,
      })),
    [n]
  )
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <i
          key={i}
          style={{
            left: b.left + '%',
            background: b.c,
            width: b.w,
            height: b.w * 0.45,
            animationDelay: b.delay + 's',
            animationDuration: b.dur + 's',
            transform: `rotate(${b.rot}deg)`,
          }}
        />
      ))}
    </div>
  )
}

import { useEffect } from 'react'
import { motion } from 'framer-motion'

// ─── Shape helpers (same maths as LandingOptionButton) ────────────────────────

function polyPath(cx, cy, r, n, cr = 0, startAngle = -90) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = ((startAngle + (360 / n) * i) * Math.PI) / 180
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)]
  })
  if (cr === 0) {
    return `M ${pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' L ')} Z`
  }
  let path = ''
  for (let i = 0; i < n; i++) {
    const prev = pts[(i - 1 + n) % n]
    const curr = pts[i]
    const next = pts[(i + 1) % n]
    const v1 = [prev[0] - curr[0], prev[1] - curr[1]]
    const l1 = Math.hypot(v1[0], v1[1])
    const u1 = [v1[0] / l1, v1[1] / l1]
    const v2 = [next[0] - curr[0], next[1] - curr[1]]
    const l2 = Math.hypot(v2[0], v2[1])
    const u2 = [v2[0] / l2, v2[1] / l2]
    const rr = Math.min(cr, l1 / 2, l2 / 2)
    const p1 = [curr[0] + u1[0] * rr, curr[1] + u1[1] * rr]
    const p2 = [curr[0] + u2[0] * rr, curr[1] + u2[1] * rr]
    path += i === 0 ? `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}` : ` L ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`
    path += ` Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
  }
  return path + ' Z'
}

function starPath(cx, cy, R, r, n, cr = 0, startAngle = -90) {
  const pts = []
  for (let i = 0; i < n * 2; i++) {
    const a = ((startAngle + (180 / n) * i) * Math.PI) / 180
    const rad = i % 2 === 0 ? R : r
    pts.push([cx + rad * Math.cos(a), cy + rad * Math.sin(a)])
  }
  if (cr === 0) {
    return `M ${pts.map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' L ')} Z`
  }
  const cnt = pts.length
  let path = ''
  for (let i = 0; i < cnt; i++) {
    const prev = pts[(i - 1 + cnt) % cnt]
    const curr = pts[i]
    const next = pts[(i + 1) % cnt]
    const v1 = [prev[0] - curr[0], prev[1] - curr[1]]
    const l1 = Math.hypot(v1[0], v1[1])
    const u1 = [v1[0] / l1, v1[1] / l1]
    const v2 = [next[0] - curr[0], next[1] - curr[1]]
    const l2 = Math.hypot(v2[0], v2[1])
    const u2 = [v2[0] / l2, v2[1] / l2]
    const rr = Math.min(cr, l1 / 2, l2 / 2)
    const p1 = [curr[0] + u1[0] * rr, curr[1] + u1[1] * rr]
    const p2 = [curr[0] + u2[0] * rr, curr[1] + u2[1] * rr]
    path += i === 0 ? `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}` : ` L ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`
    path += ` Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
  }
  return path + ' Z'
}

// The 3 green shapes from the Design Critique button hover
const COLOR = '#23C96E'
const SHAPES = [
  { d: polyPath(20, 20, 18, 3),               label: 'triangle' },
  { d: starPath(20, 20, 18, 5.58, 4, 10000),  label: '4-petal'  },
  { d: starPath(20, 20, 18, 6.48, 7, 10000),  label: '7-petal'  },
]

const springIn = { type: 'spring', stiffness: 280, damping: 18 }

/**
 * Shows the three green shapes popping in one by one (0.25 s stagger),
 * then pulsing in a gentle loop until `onDone` fires after `duration` ms.
 */
export default function CritiqueLoader({ onDone, duration = 2500 }) {
  useEffect(() => {
    const t = setTimeout(onDone, duration)
    return () => clearTimeout(t)
  }, [onDone, duration])

  return (
    <div className="flex items-center justify-center gap-8">
      {SHAPES.map(({ d, label }, i) => (
        // Outer wrapper drives the continuous pulse loop
        <motion.div
          key={label}
          animate={{ scale: [1, 1.15, 0.95, 1] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            repeatType: 'loop',
            delay: i * 0.15 + 0.9,  // start pulsing after entrance lands
            ease: 'easeInOut',
          }}
        >
          {/* Inner SVG does the entrance spring */}
          <motion.svg
            width="40"
            height="40"
            viewBox="0 0 40 40"
            fill={COLOR}
            initial={{ scale: 0, opacity: 0, rotate: -25 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ ...springIn, delay: i * 0.25 }}
          >
            <path d={d} />
          </motion.svg>
        </motion.div>
      ))}
    </div>
  )
}

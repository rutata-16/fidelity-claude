import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

const MotionLink = motion(Link)

const springShapes = {
  type: 'spring',
  stiffness: 400,
  damping: 15,
}

const VARIANTS = {
  critique: {
    fill: '#f89328',
    hoverFill: '#e07820',
    shapes: '#23C96E',
  },
  wcag: {
    fill: '#10bbff',
    hoverFill: '#0d9de0',
    shapes: '#F89328',
  },
  rate: {
    fill: '#23c96e',
    hoverFill: '#1aad5c',
    shapes: '#10BBFF',
  },
}

const btnContainerVariants = { rest: {}, hover: {} }

// ─── Shape path helpers ──────────────────────────────────────────────────────

/**
 * Regular convex polygon path.
 * cr = corner radius (0 = sharp, large number = max rounding via Q bezier).
 */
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
    path += i === 0
      ? `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`
      : ` L ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`
    path += ` Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
  }
  return path + ' Z'
}

/**
 * Star polygon (alternating outer R / inner r points).
 * cr = corner radius applied at every vertex (0 = sharp).
 * Passing cr ≥ half the shortest edge gives maximum smooth rounding (petal / flower look).
 */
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
    path += i === 0
      ? `M ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`
      : ` L ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`
    path += ` Q ${curr[0].toFixed(2)} ${curr[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`
  }
  return path + ' Z'
}

// Pre-compute paths (outside render so they're stable references)
// All shapes use viewBox="0 0 40 40", centre (20,20)

// Design Critique — #23C96E
const TRIANGLE_PATH    = polyPath(20, 20, 18, 3)                        // equilateral triangle
const STAR4_PATH       = starPath(20, 20, 18, 5.58, 4, 10000)           // 4-edge, ratio 31, fully rounded
const STAR7_PATH       = starPath(20, 20, 18, 6.48, 7, 10000)           // 7-edge, ratio 36, fully rounded

// WCAG — #F89328
const STAR12_PATH      = starPath(20, 20, 18, 6.84, 12, 0)              // 12-edge, ratio 38, sharp
const HEX_PATH         = polyPath(20, 20, 16, 6, 7)                     // hexagon, cr 7 (≈36px in 40 vb)
// Square is a plain rect — rendered inline

// Rate My Design — #10BBFF
const STAR8_PATH       = starPath(20, 20, 18, 6.84, 8, 4)               // 8-edge, ratio 38, cr 4
const PENTAGON_PATH    = polyPath(20, 20, 18, 5)                         // pentagon, sharp

// ─── Shape components ────────────────────────────────────────────────────────

/** Design Critique — triangle, rounded-4-star, rounded-7-star */
function CritiqueShapes({ color }) {
  return (
    <>
      {/* Triangle 40×40 — springs top-right */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,   y: 0,   rotate: 0 },
          hover: { scale: 1, x: 56,  y: -44, rotate: 15,  transition: springShapes },
        }}
      >
        <path d={TRIANGLE_PATH} />
      </motion.svg>

      {/* Rounded 4-star (ratio 31, cr max) — springs bottom-left */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,   y: 0,  rotate: 0 },
          hover: { scale: 1, x: -58, y: 44, rotate: -20, transition: springShapes },
        }}
      >
        <path d={STAR4_PATH} />
      </motion.svg>

      {/* Rounded 7-star (ratio 36, cr max) — springs bottom-right */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,  y: 0,  rotate: 0 },
          hover: { scale: 1, x: 58, y: 44, rotate: 30,  transition: springShapes },
        }}
      >
        <path d={STAR7_PATH} />
      </motion.svg>
    </>
  )
}

/** WCAG — 12-star (sharp), rounded hexagon, square */
function WcagShapes({ color }) {
  return (
    <>
      {/* 12-pointed star (ratio 38, sharp) — springs upward */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0, y: 0,   rotate: 0 },
          hover: { scale: 1, x: 0, y: -58, rotate: 15, transition: springShapes },
        }}
      >
        <path d={STAR12_PATH} />
      </motion.svg>

      {/* Hexagon cr 7 (36×36) — springs bottom-left */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,   y: 0,  rotate: 0 },
          hover: { scale: 1, x: -58, y: 44, rotate: -20, transition: springShapes },
        }}
      >
        <path d={HEX_PATH} />
      </motion.svg>

      {/* Square 28×28 (cr 0) — springs bottom-right */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-7 w-7 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 28 28" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,  y: 0,  rotate: 0 },
          hover: { scale: 1, x: 58, y: 44, rotate: 18, transition: springShapes },
        }}
      >
        <rect x="0" y="0" width="28" height="28" />
      </motion.svg>
    </>
  )
}

/** Rate My Design — rounded 8-star, pentagon, circle */
function RateShapes({ color }) {
  return (
    <>
      {/* Rounded 8-star (ratio 38, cr 4) — springs top-left */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,   y: 0,   rotate: 0 },
          hover: { scale: 1, x: -60, y: -44, rotate: 18, transition: springShapes },
        }}
      >
        <path d={STAR8_PATH} />
      </motion.svg>

      {/* Pentagon (5 edges, sharp) — springs top-right */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0,  y: 0,   rotate: 0 },
          hover: { scale: 1, x: 60, y: -44, rotate: -15, transition: springShapes },
        }}
      >
        <path d={PENTAGON_PATH} />
      </motion.svg>

      {/* Circle 40×40 — springs downward */}
      <motion.svg
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-10 w-10 -translate-x-1/2 -translate-y-1/2"
        viewBox="0 0 40 40" fill={color}
        variants={{
          rest:  { scale: 0, x: 0, y: 0,  rotate: 0 },
          hover: { scale: 1, x: 0, y: 56, rotate: 0,   transition: springShapes },
        }}
      >
        <circle cx="20" cy="20" r="18" />
      </motion.svg>
    </>
  )
}

function ButtonShapes({ variant, color }) {
  switch (variant) {
    case 'critique': return <CritiqueShapes color={color} />
    case 'wcag':     return <WcagShapes color={color} />
    case 'rate':     return <RateShapes color={color} />
    default:         return null
  }
}

// ─── Button ──────────────────────────────────────────────────────────────────

function LandingOptionButton({ variant, to }) {
  const { fill, hoverFill, shapes } = VARIANTS[variant]
  const label =
    variant === 'critique' ? 'Design critique'
    : variant === 'wcag'   ? 'WCAG Compatability'
    :                        'Rate My design'

  return (
    <motion.div
      initial="rest"
      animate="rest"
      whileHover="hover"
      variants={btnContainerVariants}
      className="relative inline-flex shrink-0"
      style={{ overflow: 'visible' }}
    >
      <ButtonShapes variant={variant} color={shapes} />

      <MotionLink
        to={to}
        variants={{
          rest:  { scale: 1, backgroundColor: fill },
          hover: {
            scale: 1,
            backgroundColor: hoverFill,
            transition: { type: 'tween', duration: 0.18, ease: 'easeOut' },
          },
        }}
        className="relative z-10 block rounded-lg p-3 text-center text-[24px] font-['Inter',sans-serif] font-medium leading-normal text-white outline-none ring-offset-2 focus-visible:ring-2 focus-visible:ring-[#1E1E1E]"
      >
        {label}
      </MotionLink>
    </motion.div>
  )
}

export default LandingOptionButton

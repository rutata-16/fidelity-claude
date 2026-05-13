import { motion } from 'framer-motion'

const frameBorder = 'border border-[#39b5e6] border-solid'

const shadowSpring = { type: 'spring', stiffness: 420, damping: 28 }
const liftSpring = { type: 'spring', stiffness: 450, damping: 32 }

const containerVariants = {
  idle: {},
  hover: {},
}

/**
 * Wordmark + blue “selection” frame — outer size follows “Fidelity” vs “F”.
 */
function FidelityWordmarkFace({ compact }) {
  return (
    <motion.div
      className={`relative shrink-0 bg-white ${frameBorder}`}
      initial={false}
      animate={compact ? { width: 56, height: 56 } : { width: 260, height: 86 }}
      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
      data-name="Fidelity-wordmark"
    >
      {/* Corner handles — each 6×6, centred on the corner via -3px offsets */}
      <span className={`absolute -left-[3px] -top-[3px] size-[6px] bg-white ${frameBorder}`} aria-hidden />
      <span className={`absolute -right-[3px] -top-[3px] size-[6px] bg-white ${frameBorder}`} aria-hidden />
      <span className={`absolute -left-[3px] -bottom-[3px] size-[6px] bg-white ${frameBorder}`} aria-hidden />
      <span className={`absolute -right-[3px] -bottom-[3px] size-[6px] bg-white ${frameBorder}`} aria-hidden />

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.span
          layout
          className="font-['Space_Mono',monospace] whitespace-nowrap tracking-tight text-[#1E1E1E]"
          animate={{
            fontSize: compact ? 24 : 48,
            lineHeight: compact ? '30px' : '60px',
          }}
          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
        >
          {compact ? 'F' : 'Fidelity'}
        </motion.span>
      </div>
    </motion.div>
  )
}

/**
 * Hover on the wordmark (when enabled): lifts up-left; solid peach / cyan / green
 * layers offset down-right — matches Figma reference GIF.
 */
export function InteractiveFidelityWordmark({ compact, elevateOnHover }) {
  const w = compact ? 56 : 260
  const h = compact ? 56 : 86
  const s = compact ? 0.55 : 1
  const layers = [
    { color: '#39e687', ox: 22 * s, oy: 22 * s, z: 0 },
    { color: '#39b5e6', ox: 14 * s, oy: 14 * s, z: 1 },
    { color: '#ffbf7a', ox: 8 * s, oy: 8 * s, z: 2 },
  ]

  return (
    <motion.div
      className="relative inline-flex items-center justify-center"
      variants={containerVariants}
      initial="idle"
      animate="idle"
      {...(elevateOnHover ? { whileHover: 'hover' } : {})}
    >
      {layers.map((layer) => (
        <motion.span
          key={layer.color}
          className="pointer-events-none absolute left-1/2 top-1/2"
          style={{
            width: w,
            height: h,
            zIndex: layer.z,
            marginLeft: -w / 2,
            marginTop: -h / 2,
            backgroundColor: layer.color,
          }}
          aria-hidden
          variants={{
            idle: {
              opacity: 0,
              x: 0,
              y: 0,
              transition: shadowSpring,
            },
            hover: {
              opacity: 1,
              x: layer.ox,
              y: layer.oy,
              transition: shadowSpring,
            },
          }}
        />
      ))}

      <motion.div
        className="relative z-10"
        variants={{
          idle: { x: 0, y: 0, transition: liftSpring },
          hover: { x: -8, y: -8, transition: liftSpring },
        }}
      >
        <FidelityWordmarkFace compact={compact} />
      </motion.div>
    </motion.div>
  )
}

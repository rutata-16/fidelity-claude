import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import LandingOptionButton from '../components/LandingOptionButton'
import { InteractiveFidelityWordmark } from '../components/FidelityWordmark'

const landingSpring = {
  type: 'spring',
  stiffness: 380,
  damping: 30,
}

function LandingPage() {
  const [isActivated, setIsActivated] = useState(false)

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-white px-6 py-10">
      <div className="relative flex w-full max-w-[1100px] flex-col items-center justify-center">
        <motion.div
          className="relative flex flex-col items-center"
          layout
          transition={landingSpring}
          style={{ rowGap: isActivated ? 50 : 0 }}
        >
          <motion.button
            type="button"
            layout
            onClick={() => setIsActivated(true)}
            disabled={isActivated}
            aria-expanded={isActivated}
            className="relative cursor-pointer bg-transparent p-0 outline-none disabled:cursor-default"
            transition={landingSpring}
          >
            <InteractiveFidelityWordmark compact={isActivated} elevateOnHover={!isActivated} />
          </motion.button>

          <AnimatePresence>
            {isActivated && (
              <>
                <motion.p
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={landingSpring}
                  className="font-['Space_Mono',monospace] max-w-[1020px] w-full text-center text-[24px] leading-normal font-normal text-[#1E1E1E]"
                >
                  Ready to be judged?
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scaleX: 0.82 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: 'easeOut' }}
                  className="h-px w-[326px] max-w-full shrink-0 origin-center bg-[#D9D9D9]"
                  role="presentation"
                />

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ ...landingSpring, delay: 0.05 }}
                  className="flex flex-wrap items-center justify-center gap-x-[60px] gap-y-6"
                >
                  <LandingOptionButton variant="critique" to="/design-critique" />
                  <LandingOptionButton variant="wcag" to="/wcag-compatibility" />
                  <LandingOptionButton variant="rate" to="/rate-my-design" />
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  )
}

export default LandingPage

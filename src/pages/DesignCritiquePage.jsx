import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import CritiqueLoader from '../components/CritiqueLoader'
import FileUploader from '../components/FileUploader'
import DesignCritiqueCard from '../components/DesignCritiqueCard'

// ─── Static sample data ───────────────────────────────────────────────────────
const SAMPLE_DATA = {
  level: 'pro',
  title: 'Dangerously close to perfect',
  works: {
    chips: ['Visual hierarchy', 'Design systems', 'Micro interactions', 'Edge cases'],
    points: [
      'Visual hierarchy is intentional and earned, not accidental.',
      'Design system thinking is evident — components feel reusable.',
      'Micro-interactions considered, not just screen states.',
      'Edge cases designed for (empty, error, loading states all present).',
    ],
  },
  tweaks: {
    chips: ['Tokens', 'Components'],
    points: [
      'A few spacing tokens are inconsistent across breakpoints.',
      'Some components slightly over-engineered for the use case.',
    ],
  },
  ux_principles: [
    { law: "Hick's Law",               caption: 'Choices well managed',   status: 'passes', note: 'Decision points are minimal — users always know what to do next.'         },
    { law: "Jakob's Law",              caption: 'No surprises here',      status: 'passes', note: 'Patterns feel familiar but not generic — conventions respected.'           },
    { law: "Miller's Law",             caption: 'In the memory',          status: 'warn',   note: 'A few screens carry more than 5±2 chunks — consider progressive reveal.'   },
    { law: "Fitt's Law",               caption: 'Stone\'s throw away',    status: 'fails',  note: 'Some interactive targets are too small or too close together.'             },
    { law: 'Gestalt Principles',       caption: 'Birds of a feather',     status: 'fails',  note: 'Related elements could group more visibly in a couple of places.'          },
    { law: 'Aesthetic-Usability Effect', caption: 'Looks pretty.. usable', status: 'passes', note: 'Visual polish is high — users will perceive it as easier to use.'        },
    { law: 'Peak-End Rule',            caption: 'No cliffhangers',        status: 'passes', note: 'Flow ends on a satisfying note — success states feel earned.'             },
    { law: 'Error Prevention',         caption: 'Mistakes matter',        status: 'warn',   note: 'A few destructive actions lack confirmation guards.'                       },
  ],
  consistency_scores: {
    spacing:              8,
    component_reuse:      9,
    interaction_coverage: 8,
    visual_language:      9,
  },
  roast: 'Technically, this is very good. Which is exactly what someone at this level should be worried about.',
}

// ─── Page states ──────────────────────────────────────────────────────────────
// intro → upload → analyzing → result

const fade = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit:    { opacity: 0 },
  transition: { duration: 0.3, ease: 'easeInOut' },
}

export default function DesignCritiquePage() {
  const [phase, setPhase] = useState('intro')

  const handleIntroLoaderDone  = useCallback(() => setPhase('upload'),    [])
  const handleFileSelected     = useCallback(() => setPhase('analyzing'), [])
  const handleAnalysisLoaderDone = useCallback(() => setPhase('result'),  [])

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-white px-6 py-16 overflow-x-auto">
      <AnimatePresence mode="wait">

        {/* ── Intro loader ── */}
        {phase === 'intro' && (
          <motion.div key="intro" {...fade} className="flex flex-col items-center gap-6">
            <CritiqueLoader onDone={handleIntroLoaderDone} duration={2500} />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 0.8, duration: 0.5 }}
              className="font-['Inter',sans-serif] text-[16px] text-[#1E1E1E]"
            >
              Getting things ready…
            </motion.p>
          </motion.div>
        )}

        {/* ── File uploader ── */}
        {phase === 'upload' && (
          <motion.div key="upload" {...fade} className="flex flex-col items-center gap-2">
            <h1 className="mb-6 font-['Inter',sans-serif] text-[28px] font-medium text-[#1E1E1E]">
              Upload your design
            </h1>
            <FileUploader onFile={handleFileSelected} />
          </motion.div>
        )}

        {/* ── Analysis loader ── */}
        {phase === 'analyzing' && (
          <motion.div key="analyzing" {...fade} className="flex flex-col items-center gap-6">
            <CritiqueLoader onDone={handleAnalysisLoaderDone} duration={2000} />
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="font-['Inter',sans-serif] text-[16px] text-[#1E1E1E]"
            >
              Analysing your design…
            </motion.p>
          </motion.div>
        )}

        {/* ── Result card ── */}
        {phase === 'result' && (
          <motion.div key="result" {...fade} className="flex w-full flex-col items-center">
            <DesignCritiqueCard data={SAMPLE_DATA} />
          </motion.div>
        )}

      </AnimatePresence>
    </main>
  )
}

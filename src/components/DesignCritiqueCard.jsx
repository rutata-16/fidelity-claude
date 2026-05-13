import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

// ─── Figma image assets ───────────────────────────────────────────────────────
const IMG_PRO_PAINTING    = 'https://www.figma.com/api/mcp/asset/d2544763-af67-443a-b22d-442cc24f25eb'
const IMG_SCHOLAR_PAINTING = 'https://www.figma.com/api/mcp/asset/e820a275-3566-42c0-bd07-d66d153b7148'

// ─── Progress bar colours (from spec) ────────────────────────────────────────
const BAR_COLORS = {
  spacing:              '#F89328',
  component_reuse:      '#10BBFF',
  interaction_coverage: '#2EAF57',
  visual_language:      '#E18828',
}

const BAR_LABELS = {
  spacing:              'Spacing consistency',
  component_reuse:      'Component reuse',
  interaction_coverage: 'Interaction coverage',
  visual_language:      'Visual language cohesion',
}

// ─── Chip ─────────────────────────────────────────────────────────────────────
function Chip({ status, text }) {
  const normalised = status?.toLowerCase()

  if (normalised === 'passes' || normalised === 'pass') {
    return (
      <span className="inline-flex shrink-0 items-center justify-center rounded-[1000px] bg-[#C8EFC1] px-[10px] py-[8px] font-['Inter',sans-serif] text-[14px] leading-none text-[#0D3921]">
        {text ?? 'Passes'}
      </span>
    )
  }
  if (normalised === 'warn') {
    return (
      <span className="inline-flex shrink-0 items-center justify-center rounded-[1000px] bg-[#FBE7C3] px-[10px] py-[8px] font-['Inter',sans-serif] text-[14px] leading-none text-[#6B490B]">
        {text ?? 'Tweaks'}
      </span>
    )
  }
  // fails → neutral outlined
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-[1000px] border border-[#641351] bg-white px-[10px] py-[8px] font-['Inter',sans-serif] text-[14px] leading-none text-[#641351]">
      {text ?? 'Fails'}
    </span>
  )
}

// ─── Check icon ───────────────────────────────────────────────────────────────
function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0" aria-hidden>
      <circle cx="10" cy="10" r="8.5" stroke="#23C96E" strokeWidth="1.2" />
      <path d="M6.5 10.2l2.5 2.5 4.5-5" stroke="#23C96E" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ─── Alert icon ───────────────────────────────────────────────────────────────
function AlertIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="shrink-0" aria-hidden>
      <circle cx="10" cy="10" r="8.5" stroke="#F89328" strokeWidth="1.2" />
      <path d="M10 6.5v4M10 13.5h.01" stroke="#F89328" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

// ─── Divider ──────────────────────────────────────────────────────────────────
function Divider() {
  return <div className="h-px w-[700px] shrink-0 bg-[#D9D9D9]" role="presentation" />
}

// ─── Fun card ─────────────────────────────────────────────────────────────────
function FunCard({ image, caption, width = 250 }) {
  return (
    <div
      className="flex shrink-0 flex-col items-center gap-3 rounded-[12px] p-4"
      style={{ width, background: 'linear-gradient(90deg,#E6DCDC,#E6DCDC)' }}
    >
      <div className="overflow-hidden rounded-[12px]" style={{ width: 200, height: 200 }}>
        <img src={image} alt="" className="h-full w-full object-cover" />
      </div>
      <p className="font-['Inria_Serif',serif] text-[20px] leading-normal text-[#1E1E1E]">
        {caption}
      </p>
    </div>
  )
}

// ─── Progress bar row ─────────────────────────────────────────────────────────
function ProgressRow({ label, score, color }) {
  const pct = `${(score / 10) * 100}%`
  return (
    <div className="flex w-full flex-col gap-2">
      <div className="flex w-full items-center justify-between font-['Inter',sans-serif] text-[16px] text-[#1E1E1E]">
        <span>{label}</span>
        <span>{score}/10</span>
      </div>
      <div className="relative h-[5px] w-full overflow-hidden rounded-[1000px] bg-[#D9D9D9]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-[1000px]"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: pct }}
          transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
        />
      </div>
    </div>
  )
}

// ─── UX Principle row ─────────────────────────────────────────────────────────
function PrincipleRow({ principle }) {
  const { law, caption, note, status } = principle
  return (
    <div className="flex w-full items-start gap-[38px]">
      <div className="flex w-[500px] shrink-0 flex-col gap-[10px]">
        <div className="flex items-center gap-4">
          <span className="font-['Inter',sans-serif] text-[20px] text-[#1E1E1E]">{law}</span>
          <div className="size-[6px] shrink-0 rounded-full bg-[#1E1E1E]" aria-hidden />
          <span className="font-['Inter',sans-serif] text-[16px] text-[#1E1E1E]">{caption}</span>
        </div>
        {note && note !== '...' && (
          <p className="font-['Inter',sans-serif] text-[16px] leading-normal text-[#1E1E1E]">{note}</p>
        )}
      </div>
      <Chip status={status} />
    </div>
  )
}

// ─── Main card ────────────────────────────────────────────────────────────────
export default function DesignCritiqueCard({ data }) {
  const [showAll, setShowAll] = useState(false)

  const { level, title, works, tweaks, ux_principles, consistency_scores, roast } = data

  const VISIBLE_COUNT = 5
  const visiblePrinciples = ux_principles.slice(0, VISIBLE_COUNT)
  const hiddenPrinciples  = ux_principles.slice(VISIBLE_COUNT)
  const hiddenCount = hiddenPrinciples.length

  // Level badge label
  const levelLabel =
    level === 'pro'      ? 'Pro level'
    : level === 'mid'    ? 'Mid level'
    :                      'Beginner level'

  return (
    <motion.div
      className="w-full max-w-[1100px] rounded-[24px] bg-white p-6"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
    >
      {/* ── Inner content ── */}
      <div className="mx-auto flex w-[958px] flex-col items-center gap-6">

        {/* ── 1. Header ── */}
        <div className="flex w-full flex-col items-end gap-2">
          <span className="inline-flex items-center justify-center rounded-[1000px] border border-[#0D3921] px-[10px] py-[8px] font-['Inter',sans-serif] text-[14px] text-[#0D3921]">
            {levelLabel}
          </span>
          <h2 className="w-full text-center font-['Inter',sans-serif] text-[28px] font-medium text-[#1E1E1E]">
            {title}
          </h2>
        </div>

        {/* ── 2. Works / Tweaks + Pro fun card ── */}
        <div className="flex w-full items-start justify-between">

          {/* Left: works + tweaks */}
          <div className="flex w-[600px] shrink-0 flex-col gap-5">

            {/* Works */}
            <div className="flex flex-col gap-3">
              <p className="font-['Inter',sans-serif] text-[20px] font-medium text-[#1E1E1E]">Works</p>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-1">
                  {works.chips.map((chip) => (
                    <Chip key={chip} status="passes" text={chip} />
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  {works.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-3">
                      <CheckIcon />
                      <p className="font-['Inter',sans-serif] text-[16px] leading-normal text-[#1E1E1E]">{pt}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Tweaks */}
            <div className="flex flex-col gap-3">
              <p className="font-['Inter',sans-serif] text-[20px] font-medium text-[#1E1E1E]">Tweaks</p>
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap gap-1">
                  {tweaks.chips.map((chip) => (
                    <Chip key={chip} status="warn" text={chip} />
                  ))}
                </div>
                <div className="flex flex-col gap-2">
                  {tweaks.points.map((pt) => (
                    <div key={pt} className="flex items-start gap-3">
                      <AlertIcon />
                      <p className="font-['Inter',sans-serif] text-[16px] leading-normal text-[#1E1E1E]">{pt}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Pro fun card */}
          <FunCard
            image={IMG_PRO_PAINTING}
            caption="Owning the canvas"
            width={232}
          />
        </div>

        <Divider />

        {/* ── 3. Generic fun card + UX Principles ── */}
        <div className="flex w-full items-start justify-between gap-6">

          {/* Left: scholar fun card */}
          <FunCard
            image={IMG_SCHOLAR_PAINTING}
            caption="Scholarly tinkering"
            width={250}
          />

          {/* Right: UX Principles */}
          <div className="flex flex-1 flex-col gap-3.5 items-end">
            <div className="flex w-full flex-col gap-4">
              <p className="w-full text-center font-['Inter',sans-serif] text-[20px] font-medium text-[#1E1E1E]">
                UX Principles Check
              </p>
              <div className="flex flex-col gap-3">
                {visiblePrinciples.map((p) => (
                  <PrincipleRow key={p.law} principle={p} />
                ))}

                <AnimatePresence>
                  {showAll && hiddenPrinciples.map((p) => (
                    <motion.div
                      key={p.law}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <PrincipleRow principle={p} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            {hiddenCount > 0 && (
              <button
                onClick={() => setShowAll((v) => !v)}
                className="font-['Inter',sans-serif] text-[16px] font-medium text-[#1E1E1E] underline decoration-solid underline-offset-2 hover:opacity-70"
              >
                {showAll ? 'View less' : `View ${hiddenCount} more`}
              </button>
            )}
          </div>
        </div>

        <Divider />

        {/* ── 4. Design Consistency Score ── */}
        <div className="flex w-full flex-col items-center gap-[15px]">
          <p className="font-['Inter',sans-serif] text-[20px] font-medium text-[#1E1E1E]">
            Design Consistency Score
          </p>
          <div className="flex w-full flex-col gap-3">
            {Object.entries(consistency_scores).map(([key, score]) => (
              <ProgressRow
                key={key}
                label={BAR_LABELS[key]}
                score={score}
                color={BAR_COLORS[key]}
              />
            ))}
          </div>
          <p className="w-full font-['Inter',sans-serif] text-[12px] italic text-black opacity-70">
            These scores reflect design craft only — for overall rating go to Rate my design.
          </p>
        </div>

        <Divider />

        {/* ── 5. Roast ── */}
        <div className="flex w-full flex-col gap-3 rounded-[12px] bg-[#AFE8FF] px-6 py-3">
          <p className="font-['Inria_Serif',serif] text-[20px] text-[#1E1E1E]">
            On a side note...
          </p>
          <div className="flex items-center justify-end gap-1">
            <span
              className="shrink-0 leading-none text-[#1E1E1E]"
              style={{ fontFamily: 'Times New Roman, serif', fontSize: 54 }}
              aria-hidden
            >
              "
            </span>
            <p className="font-['Inria_Serif',serif] text-right text-[20px] italic text-black">
              {roast}
            </p>
          </div>
        </div>

      </div>
    </motion.div>
  )
}

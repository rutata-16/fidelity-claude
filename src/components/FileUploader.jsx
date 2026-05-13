import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

function UploadIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 15V3M7 8l5-5 5 5M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
        stroke="#1E1E1E"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * File upload drop-zone — Design Critique variant.
 * Figma node 27:87 — dashed orange border, white bg, radius 12px.
 * Calls onFile(File) when a file is chosen or dropped.
 */
export default function FileUploader({ onFile }) {
  const inputRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)

  function handleFiles(files) {
    if (files && files.length > 0) onFile(files[0])
  }

  function onDragOver(e) {
    e.preventDefault()
    setIsDragging(true)
  }

  function onDragLeave() {
    setIsDragging(false)
  }

  function onDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    handleFiles(e.dataTransfer.files)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: 'spring', stiffness: 340, damping: 28 }}
      className="flex flex-col items-center gap-3"
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-label="Upload a design file"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        animate={{ borderColor: isDragging ? '#e07820' : '#f89328' }}
        className="cursor-pointer rounded-[12px] border border-dashed border-[#f89328] bg-white p-[44px] transition-shadow hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f89328] focus-visible:ring-offset-2"
      >
        <div className="flex w-[327px] flex-col items-center gap-[25px]">
          <UploadIcon />
          <p className="font-['Space_Mono',monospace] text-center text-[16px] leading-normal text-[#1E1E1E]">
            <span className="text-[#f89328]">Upload</span>
            {' or drag and drop files here'}
          </p>
        </div>
      </motion.div>

      <p className="font-['Inter',sans-serif] text-[13px] text-[#1E1E1E] opacity-50">
        PNG, JPG or WebP — any resolution
      </p>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
    </motion.div>
  )
}

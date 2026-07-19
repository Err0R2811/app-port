"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useEffect } from "react"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  subtitle: string
  content: {
    problem: string
    solution: string
    outcome: string
    techStack: string[]
    liveUrl?: string
    githubUrl?: string
  }
}

export default function Modal({ isOpen, onClose, title, subtitle, content }: ModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#09090b]/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-3xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl p-6 md:p-8 z-10 max-h-[85vh] overflow-y-auto font-archivo"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white transition-colors cursor-pointer p-2 rounded-full hover:bg-zinc-800"
              aria-label="Close modal"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Header */}
            <div className="mb-6 border-b border-zinc-800 pb-4">
              <span className="text-xs font-mono text-[#10b981] uppercase tracking-wider mb-1 block">
                Case Study
              </span>
              <h3 className="text-2xl md:text-3xl font-bold text-white font-space">
                {title}
              </h3>
              <p className="text-sm text-zinc-400 font-mono mt-1">{subtitle}</p>
            </div>

            {/* Case Study Details */}
            <div className="space-y-6">
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
                  01. The Problem
                </h4>
                <p className="text-zinc-300 leading-relaxed text-sm">
                  {content.problem}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
                  02. The Solution
                </h4>
                <p className="text-zinc-300 leading-relaxed text-sm">
                  {content.solution}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-2">
                  03. The Outcome
                </h4>
                <p className="text-zinc-300 leading-relaxed text-sm">
                  {content.outcome}
                </p>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-3">
                  System Architecture & Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {content.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-zinc-800 border border-zinc-700 text-zinc-300 rounded text-xs font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="mt-8 pt-4 border-t border-zinc-800 flex flex-wrap gap-4">
              {content.liveUrl && (
                <a
                  href={content.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 bg-[#10b981] hover:bg-[#059669] text-black font-semibold rounded-lg text-xs font-mono transition-all active:scale-95 cursor-pointer"
                >
                  Visit Live Interface
                </a>
              )}
              {content.githubUrl && (
                <a
                  href={content.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 border border-zinc-700 hover:border-zinc-500 text-white rounded-lg text-xs font-mono transition-all active:scale-95 cursor-pointer"
                >
                  Explore Source
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

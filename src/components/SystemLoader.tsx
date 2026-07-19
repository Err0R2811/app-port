"use client"

import { useEffect, useState, useRef } from "react"
import gsap from "gsap"

interface SystemLoaderProps {
  onComplete: () => void
}

export default function SystemLoader({ onComplete }: SystemLoaderProps) {
  const [percent, setPercent] = useState(0)
  const [logIndex, setLogIndex] = useState(0)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const logs = [
    "SYNCING_DATA_CORES...",
    "INITIALIZING_LLM_PIPELINES...",
    "ESTABLISHING_AGENTIC_ROUTING...",
    "VERIFYING_SECURE_AUTH...",
    "SYSTEMS_OPERATIONAL_READY."
  ]

  useEffect(() => {
    const counterObj = { value: 0 }
    
    // GSAP count up animation
    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          opacity: 0,
          duration: 0.8,
          ease: "power3.inOut",
          onComplete: onComplete
        })
      }
    })

    timeline.to(counterObj, {
      value: 100,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        const val = Math.floor(counterObj.value)
        setPercent(val)
        // Progressively show different logs based on count
        const nextIndex = Math.min(
          logs.length - 1,
          Math.floor((val / 100) * logs.length)
        )
        setLogIndex(nextIndex)
      }
    })

    return () => {
      timeline.kill()
    }
  }, [onComplete])

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-[#09090b] z-[9999] flex flex-col justify-between p-12 font-mono"
    >
      {/* Top Details */}
      <div className="flex justify-between items-start text-xs text-[#10b981]/50">
        <div>
          <p>SYSTEM_INITIALIZATION_PROTOCOL_v1.0.4</p>
          <p>HOST: ARYAN_P_PATEL</p>
        </div>
        <div className="text-right">
          <p>UTC: {new Date().toISOString().substring(11, 19)}</p>
          <p>STATUS: BOOTING</p>
        </div>
      </div>

      {/* Center Loader */}
      <div className="max-w-xl w-full mx-auto flex flex-col items-start justify-center flex-grow">
        <span className="text-xs text-[#10b981] mb-2 uppercase tracking-widest font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#10b981] animate-ping" />
          {logs[logIndex]}
        </span>
        <div className="text-6xl font-bold text-white mb-6 select-none font-space tracking-tight">
          {percent}%
        </div>
        
        {/* Progress Bar Container */}
        <div className="w-full h-[2px] bg-zinc-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#10b981] transition-all duration-100 ease-out shadow-[0_0_10px_#10b981]"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Footer details */}
      <div className="flex justify-between items-end text-[10px] text-zinc-500">
        <p>© 2026 ARYAN PORTFOLIO CORE. ALL RIGHTS RESERVED.</p>
        <p>[ESC] TO SKIP</p>
      </div>
    </div>
  )
}

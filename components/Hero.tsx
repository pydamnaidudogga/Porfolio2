'use client'

import { useEffect, useRef } from 'react'

const roles = ['Full Stack Engineer', 'MERN Specialist', 'Backend Architect', 'API Designer']

export default function Hero() {
  const roleRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let i = 0
    let charIdx = 0
    let deleting = false
    let timeout: ReturnType<typeof setTimeout>

    function type() {
      const current = roles[i % roles.length]
      if (!roleRef.current) return

      if (!deleting) {
        roleRef.current.textContent = current.slice(0, charIdx + 1)
        charIdx++
        if (charIdx === current.length) {
          deleting = true
          timeout = setTimeout(type, 1800)
          return
        }
      } else {
        roleRef.current.textContent = current.slice(0, charIdx - 1)
        charIdx--
        if (charIdx === 0) {
          deleting = false
          i++
        }
      }
      timeout = setTimeout(type, deleting ? 60 : 90)
    }

    timeout = setTimeout(type, 600)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 pt-20"
    >
      {/* Grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(110,231,247,1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(110,231,247,1) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Status badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#1e1e2e] bg-[#111118] text-xs text-[#94a3b8] mb-10"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          <span className="w-2 h-2 rounded-full bg-[#6ee7f7] animate-pulse" />
          Open to Senior / Full Stack roles · Bangalore, India
        </div>

        {/* Name */}
        <h1
          className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-none mb-4"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          <span className="text-[#e2e8f0]">Pydamnaidu</span>
          <br />
          <span className="gradient-text">Dogga</span>
        </h1>

        {/* Dynamic role */}
        <div className="text-xl sm:text-2xl text-[#94a3b8] mb-6 h-8 flex items-center justify-center gap-2" style={{ fontFamily: 'var(--font-mono)' }}>
          <span className="text-[#4a4a6a]">&gt;</span>
          <span ref={roleRef} className="text-[#6ee7f7]" />
          <span className="w-0.5 h-6 bg-[#6ee7f7] animate-pulse" />
        </div>

        {/* Summary */}
        <p className="max-w-2xl mx-auto text-[#94a3b8] text-lg leading-relaxed mb-10">
          3+ years shipping production-grade web platforms with the MERN stack.
          Specialized in API architecture, blockchain integrations, and building
          experiences users love.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#experience"
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#6ee7f7] to-[#a78bfa] text-[#0a0a0f] font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-[#6ee7f7]/20"
          >
            View My Work
          </a>
          <a
            href="mailto:paidam360@gmail.com"
            className="px-8 py-3 rounded-xl border border-[#1e1e2e] text-[#e2e8f0] text-sm font-medium hover:border-[#6ee7f7]/40 hover:text-[#6ee7f7] transition-all"
          >
            Get In Touch
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16">
          {[
            { value: '3+', label: 'Years Experience' },
            { value: '5+', label: 'Crypto Integrations' },
            { value: '40%', label: 'User Engagement Lift' },
            { value: '50%', label: 'Latency Reduction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div
                className="text-3xl sm:text-4xl font-bold gradient-text mb-1"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-[#4a4a6a] uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#4a4a6a] animate-bounce">
          <span className="text-xs" style={{ fontFamily: 'var(--font-mono)' }}>scroll</span>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M8 3v10M3 8l5 5 5-5" />
          </svg>
        </div>
      </div>
    </section>
  )
}

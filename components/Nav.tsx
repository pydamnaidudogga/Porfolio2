'use client'

import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-[#1e1e2e]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6ee7f7] to-[#a78bfa] flex items-center justify-center text-[#0a0a0f] font-bold text-sm font-mono transition-transform group-hover:scale-110">
            PD
          </span>
          <span className="text-[#e2e8f0] font-semibold tracking-tight hidden sm:block" style={{ fontFamily: 'var(--font-display)' }}>
            Pydamnaidu
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav-link text-sm text-[#94a3b8] hover:text-[#6ee7f7] transition-colors duration-200 ${
                  active === link.href ? 'active text-[#6ee7f7]' : ''
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href="mailto:paidam360@gmail.com"
          className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg border border-[#6ee7f7]/30 text-[#6ee7f7] text-sm font-medium hover:bg-[#6ee7f7]/10 transition-all duration-200"
        >
          <span className="w-2 h-2 rounded-full bg-[#6ee7f7] animate-pulse" />
          Available for work
        </a>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-[#94a3b8] hover:text-[#6ee7f7] transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#111118]/95 backdrop-blur-xl border-b border-[#1e1e2e] px-6 pb-6 pt-2">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-[#94a3b8] hover:text-[#6ee7f7] transition-colors block py-1"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:paidam360@gmail.com"
                className="text-sm text-[#6ee7f7] border border-[#6ee7f7]/30 rounded-lg px-4 py-2 inline-flex items-center gap-2"
                onClick={() => setMenuOpen(false)}
              >
                <span className="w-2 h-2 rounded-full bg-[#6ee7f7] animate-pulse" />
                Available for work
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  )
}

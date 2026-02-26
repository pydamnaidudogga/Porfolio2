export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[#6ee7f7] text-sm font-mono">01.</span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">About Me</span>
              <div className="flex-1 h-px bg-[#1e1e2e]" />
            </div>

            <h2
              className="text-4xl sm:text-5xl font-bold text-[#e2e8f0] mb-6 leading-tight"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Building digital{' '}
              <span className="gradient-text">infrastructure</span>{' '}
              that scales.
            </h2>

            <div className="space-y-4 text-[#94a3b8] leading-relaxed">
              <p>
                I&apos;m a Full Stack Engineer based in Bangalore with over 3 years of experience
                building production-grade MERN applications. I bridge the gap between clean user
                interfaces and robust backend systems — from real-time WebSocket features to
                distributed crypto wallet APIs.
              </p>
              <p>
                At Vimo Software, I independently architected and shipped API services for crypto
                trading platforms, integrating 5+ blockchain networks including Polygon, Tron,
                Kraken, and Binance. At VSM Infotech, I built secure payment systems, role-based
                auth, and automation workflows from the ground up.
              </p>
              <p>
                Currently pursuing my MCA in AI &amp; ML at Chandigarh University while staying
                on the cutting edge of full-stack development. I thrive in fast-paced Agile
                environments and love turning complex requirements into elegant, performant code.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="tel:+919133726921"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111118] border border-[#1e1e2e] text-sm text-[#94a3b8] hover:border-[#6ee7f7]/30 hover:text-[#6ee7f7] transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
                +91 9133726921
              </a>
              <a
                href="mailto:paidam360@gmail.com"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111118] border border-[#1e1e2e] text-sm text-[#94a3b8] hover:border-[#6ee7f7]/30 hover:text-[#6ee7f7] transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                paidam360@gmail.com
              </a>
              <a
                href="https://pydamnaidudogga.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#111118] border border-[#1e1e2e] text-sm text-[#94a3b8] hover:border-[#6ee7f7]/30 hover:text-[#6ee7f7] transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                </svg>
                Bangalore, India
              </a>
            </div>
          </div>

          {/* Right: Code snippet aesthetic card */}
          <div className="relative">
            <div className="card-glow rounded-2xl bg-[#111118] overflow-hidden">
              {/* Editor header */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[#1e1e2e] bg-[#16161f]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-4 text-xs text-[#4a4a6a] font-mono">profile.ts</span>
              </div>

              {/* Code content */}
              <pre className="p-6 text-sm leading-relaxed overflow-x-auto" style={{ fontFamily: 'var(--font-mono)' }}>
                <code>
                  <span className="text-[#4a4a6a]">// Developer Profile</span>{'\n'}
                  <span className="text-[#a78bfa]">const</span>
                  <span className="text-[#e2e8f0]"> profile </span>
                  <span className="text-[#6ee7f7]">=</span>
                  <span className="text-[#e2e8f0]"> {'{'}</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">name</span>
                  <span className="text-[#e2e8f0]">: </span>
                  <span className="text-[#a8ff78]">&apos;Pydamnaidu Dogga&apos;</span>
                  <span className="text-[#e2e8f0]">,</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">role</span>
                  <span className="text-[#e2e8f0]">: </span>
                  <span className="text-[#a8ff78]">&apos;Full Stack Engineer&apos;</span>
                  <span className="text-[#e2e8f0]">,</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">stack</span>
                  <span className="text-[#e2e8f0]">: [</span>{'\n'}
                  {'    '}<span className="text-[#a8ff78]">&apos;React&apos;</span>
                  <span className="text-[#e2e8f0]">, </span>
                  <span className="text-[#a8ff78]">&apos;Node.js&apos;</span>
                  <span className="text-[#e2e8f0]">,</span>{'\n'}
                  {'    '}<span className="text-[#a8ff78]">&apos;TypeScript&apos;</span>
                  <span className="text-[#e2e8f0]">, </span>
                  <span className="text-[#a8ff78]">&apos;MongoDB&apos;</span>{'\n'}
                  {'  '}<span className="text-[#e2e8f0]">],</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">experience</span>
                  <span className="text-[#e2e8f0]">: </span>
                  <span className="text-[#febc2e]">3</span>
                  <span className="text-[#e2e8f0]">,</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">status</span>
                  <span className="text-[#e2e8f0]">: </span>
                  <span className="text-[#a8ff78]">&apos;open_to_work&apos;</span>
                  <span className="text-[#e2e8f0]">,</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">location</span>
                  <span className="text-[#e2e8f0]">: </span>
                  <span className="text-[#a8ff78]">&apos;Bangalore, India&apos;</span>
                  <span className="text-[#e2e8f0]">,</span>{'\n'}
                  {'  '}<span className="text-[#6ee7f7]">passion</span>
                  <span className="text-[#e2e8f0]">: </span>
                  <span className="text-[#a8ff78]">&apos;Scalable APIs&apos;</span>{'\n'}
                  <span className="text-[#e2e8f0]">{'}'}</span>{'\n\n'}
                  <span className="text-[#4a4a6a]">// Currently studying</span>{'\n'}
                  <span className="text-[#a78bfa]">const</span>
                  <span className="text-[#e2e8f0]"> degree </span>
                  <span className="text-[#6ee7f7]">=</span>
                  <span className="text-[#a8ff78]"> &apos;MCA (AI & ML)&apos;</span>
                </code>
              </pre>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 px-4 py-2 bg-gradient-to-r from-[#6ee7f7] to-[#a78bfa] rounded-xl text-[#0a0a0f] text-xs font-bold shadow-lg">
              Available · Full-time
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

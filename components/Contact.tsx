export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#111118]/40">
      <div className="max-w-3xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex-1 h-px bg-[#1e1e2e]" />
          <span className="text-[#6ee7f7] text-sm font-mono">07.</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">Contact</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </div>

        <h2
          className="text-4xl sm:text-5xl font-bold text-[#e2e8f0] mb-6"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Let&apos;s Build Something{' '}
          <span className="gradient-text">Together</span>
        </h2>

        <p className="text-[#94a3b8] text-lg leading-relaxed mb-10 max-w-xl mx-auto">
          I&apos;m actively looking for senior full stack or backend-focused roles.
          If you&apos;re working on something interesting, let&apos;s talk.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="mailto:paidam360@gmail.com"
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#6ee7f7] to-[#a78bfa] text-[#0a0a0f] font-bold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-[#6ee7f7]/20 flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            Send Email
          </a>
          <a
            href="tel:+919133726921"
            className="px-8 py-4 rounded-xl border border-[#1e1e2e] text-[#e2e8f0] text-sm font-medium hover:border-[#6ee7f7]/40 hover:text-[#6ee7f7] transition-all flex items-center gap-2"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.06 1.18 2 2 0 012.03 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
            </svg>
            +91 91337 26921
          </a>
        </div>

        {/* Contact info cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          <div className="card-glow rounded-xl bg-[#111118] p-5">
            <div className="text-xs text-[#4a4a6a] font-mono mb-2 uppercase tracking-wider">Email</div>
            <a
              href="mailto:paidam360@gmail.com"
              className="text-[#6ee7f7] hover:underline text-sm"
            >
              paidam360@gmail.com
            </a>
          </div>
          <div className="card-glow rounded-xl bg-[#111118] p-5">
            <div className="text-xs text-[#4a4a6a] font-mono mb-2 uppercase tracking-wider">Phone</div>
            <a
              href="tel:+919133726921"
              className="text-[#6ee7f7] hover:underline text-sm"
            >
              +91 9133726921
            </a>
          </div>
          <div className="card-glow rounded-xl bg-[#111118] p-5">
            <div className="text-xs text-[#4a4a6a] font-mono mb-2 uppercase tracking-wider">Location</div>
            <span className="text-[#94a3b8] text-sm">Bangalore, India</span>
          </div>
          <div className="card-glow rounded-xl bg-[#111118] p-5">
            <div className="text-xs text-[#4a4a6a] font-mono mb-2 uppercase tracking-wider">Availability</div>
            <span className="text-[#6ee7f7] text-sm flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#6ee7f7] animate-pulse" />
              Open to opportunities
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

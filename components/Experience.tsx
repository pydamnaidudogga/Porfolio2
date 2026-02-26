const experiences = [
  {
    company: 'Vimo Software Development Pvt. Ltd.',
    role: 'Full Stack Developer',
    period: 'Apr 2024 – Apr 2025',
    type: 'Production · Fintech / Crypto',
    highlights: [
      'Built and shipped scalable full-stack web applications using React, Node.js, and MongoDB for customer-facing production platforms.',
      'Architected distributed API services for crypto wallet transfers, trading, and blockchain integrations (Polygon, Tron, Kraken, Binance, CoinX) with high availability and low latency.',
      'Implemented JWT-based authentication, authorization middleware, and proactively resolved complex security and performance issues.',
      'Collaborated across product, business, and engineering teams to translate customer needs into feature requirements in a fast-paced Agile environment.',
      'Delivered peer code reviews and production support, consistently shipping high-quality code on schedule through full SDLC.',
    ],
    tags: ['React', 'Node.js', 'MongoDB', 'Blockchain', 'Polygon', 'Tron', 'Binance', 'JWT', 'REST APIs', 'Agile'],
  },
  {
    company: 'VSM Infotech',
    role: 'Junior Full Stack Developer',
    period: 'Mar 2022 – Mar 2024',
    type: 'Startup · Full-Stack Product',
    highlights: [
      'Onboarded quickly to an existing codebase and shipped frontend and backend modules using React and Node.js with minimal ramp-up time.',
      'Implemented secure payment processing with Razorpay, WhatsApp API integrations, and automation-based email workflows.',
      'Built role-based authentication and authorization systems following secure coding best practices and Agile ceremonies.',
      'Designed RESTful APIs and microservice-style backend services using Next.js API routes; self-directed day-to-day development.',
      'Built secure middleware for authentication, logging, and error handling; worked with MongoDB for efficient data storage and retrieval.',
    ],
    tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Razorpay', 'WhatsApp API', 'RBAC', 'Microservices', 'REST APIs'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-[#111118]/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-16">
          <span className="text-[#6ee7f7] text-sm font-mono">02.</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">Experience</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[#6ee7f7]/40 via-[#a78bfa]/30 to-transparent hidden md:block" style={{ left: '11px' }} />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <div key={idx} className="relative md:pl-14">
                {/* Dot */}
                <div className="hidden md:flex absolute left-0 top-2 w-6 h-6 rounded-full border-2 border-[#6ee7f7] bg-[#0a0a0f] items-center justify-center" style={{ left: '-1px' }}>
                  <div className="w-2 h-2 rounded-full bg-[#6ee7f7]" />
                </div>

                <div className="card-glow rounded-2xl bg-[#111118] p-6 sm:p-8">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-6">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#4a4a6a] text-xs font-mono">{exp.type}</span>
                      </div>
                      <h3
                        className="text-xl font-bold text-[#e2e8f0]"
                        style={{ fontFamily: 'var(--font-display)' }}
                      >
                        {exp.role}
                      </h3>
                      <p className="text-[#6ee7f7] font-medium mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex-shrink-0">
                      <span className="px-3 py-1 rounded-full bg-[#16161f] border border-[#1e1e2e] text-xs text-[#94a3b8] font-mono">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-3 mb-6">
                    {exp.highlights.map((point, i) => (
                      <li key={i} className="flex gap-3 text-sm text-[#94a3b8] leading-relaxed">
                        <span className="text-[#6ee7f7] mt-0.5 flex-shrink-0">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="skill-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

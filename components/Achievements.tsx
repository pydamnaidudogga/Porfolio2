const achievements = [
  {
    metric: '40%',
    label: 'User Engagement Increase',
    description:
      'Redesigned and developed HTML5-based user interfaces, improving usability, navigation flows, and performance — leading to a measurable lift in engagement.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M23 6l-9.5 9.5-5-5L1 18" />
        <path d="M17 6h6v6" />
      </svg>
    ),
    color: '#6ee7f7',
  },
  {
    metric: '50%',
    label: 'Latency Reduction',
    description:
      'Designed and implemented optimized backend API services, cutting transaction latency in half and significantly improving system responsiveness and UX.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    color: '#a78bfa',
  },
  {
    metric: '5+',
    label: 'Platform Integrations',
    description:
      'Successfully integrated 5+ external crypto and trading platforms including Polygon, Tron, Kraken, Binance, and CoinX with high availability and minimal downtime.',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="7" height="7" rx="1" />
        <rect x="15" y="3" width="7" height="7" rx="1" />
        <rect x="15" y="14" width="7" height="7" rx="1" />
        <rect x="2" y="14" width="7" height="7" rx="1" />
        <line x1="9" y1="6.5" x2="15" y2="6.5" />
        <line x1="9" y1="17.5" x2="15" y2="17.5" />
        <line x1="5.5" y1="10" x2="5.5" y2="14" />
        <line x1="18.5" y1="10" x2="18.5" y2="14" />
      </svg>
    ),
    color: '#6ee7f7',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 px-6 bg-[#111118]/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#6ee7f7] text-sm font-mono">05.</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">Achievements</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </div>

        <h2
          className="text-4xl font-bold text-[#e2e8f0] mb-12"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Key <span className="gradient-text">Impact</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item) => (
            <div key={item.label} className="card-glow rounded-2xl bg-[#111118] p-8 relative overflow-hidden group">
              {/* Background accent */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full opacity-5 group-hover:opacity-10 transition-opacity"
                style={{ background: item.color, filter: 'blur(40px)', transform: 'translate(30%, -30%)' }}
              />

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6"
                style={{
                  background: `${item.color}15`,
                  border: `1px solid ${item.color}30`,
                  color: item.color,
                }}
              >
                {item.icon}
              </div>

              {/* Metric */}
              <div
                className="text-5xl font-bold mb-2 gradient-text"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.metric}
              </div>

              <h3 className="text-base font-semibold text-[#e2e8f0] mb-3" style={{ fontFamily: 'var(--font-display)' }}>
                {item.label}
              </h3>

              <p className="text-sm text-[#94a3b8] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

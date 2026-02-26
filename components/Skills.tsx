const skillGroups = [
  {
    category: 'Core Stack',
    icon: '⚡',
    color: '#6ee7f7',
    skills: ['React.js', 'Next.js', 'Node.js', 'Express.js', 'TypeScript', 'MongoDB'],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#a78bfa',
    skills: ['Redux', 'Material UI', 'Tailwind CSS', 'SCSS', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend & Architecture',
    icon: '🏗️',
    color: '#6ee7f7',
    skills: ['REST APIs', 'JWT Auth', 'RBAC', 'Microservices', 'WebSockets', 'Distributed Systems'],
  },
  {
    category: 'Integrations',
    icon: '🔗',
    color: '#a78bfa',
    skills: ['Razorpay', 'Twilio', 'WhatsApp API', 'Crypto Wallet APIs', 'OAuth 2.0', 'Polygon', 'Tron', 'Binance'],
  },
  {
    category: 'Cloud & DevOps',
    icon: '☁️',
    color: '#6ee7f7',
    skills: ['AWS EC2', 'AWS S3', 'AWS SES', 'Docker', 'CI/CD', 'Linux', 'Vercel', 'Git'],
  },
  {
    category: 'Testing & Tools',
    icon: '🧪',
    color: '#a78bfa',
    skills: ['Jest', 'Cypress', 'Postman', 'Firebase'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#6ee7f7] text-sm font-mono">04.</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">Skills</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </div>

        <h2
          className="text-4xl font-bold text-[#e2e8f0] mb-12"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Technical <span className="gradient-text">Expertise</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="card-glow rounded-2xl bg-[#111118] p-6">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h3 className="text-sm font-semibold text-[#e2e8f0]" style={{ fontFamily: 'var(--font-display)' }}>
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Blockchain expertise highlight */}
        <div className="mt-8 card-glow rounded-2xl bg-gradient-to-br from-[#111118] to-[#16161f] p-6 sm:p-8 border border-[#6ee7f7]/10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#6ee7f7]/20 to-[#a78bfa]/20 border border-[#6ee7f7]/20 flex items-center justify-center text-2xl">
              ₿
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#e2e8f0] mb-1" style={{ fontFamily: 'var(--font-display)' }}>
                Blockchain & Crypto Specialization
              </h3>
              <p className="text-[#94a3b8] text-sm leading-relaxed">
                End-to-end experience building distributed crypto wallet APIs, exchange integrations, and
                real-time trading infrastructure on Polygon, Tron, Kraken, Binance, and CoinX networks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

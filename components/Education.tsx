const education = [
  {
    degree: 'MCA – Artificial Intelligence & Machine Learning',
    institution: 'Chandigarh University',
    period: 'Aug 2024 – May 2026',
    status: 'In Progress',
    statusColor: '#6ee7f7',
    description:
      'Advanced study in AI/ML methodologies, combining deep learning, neural networks, and data engineering with full-stack software development. Actively applying learnings to real-world projects.',
  },
  {
    degree: 'B.Sc. Computer Science',
    institution: 'Andhra University',
    period: 'Aug 2018 – May 2021',
    status: 'Completed',
    statusColor: '#a78bfa',
    description:
      'Foundation in computer science, algorithms, data structures, and software engineering principles. Graduated with strong fundamentals that underpin current engineering practice.',
  },
  {
    degree: 'Certification in Web Development',
    institution: 'Coding Ninjas',
    period: '2021 – 2022',
    status: 'Certified',
    statusColor: '#a78bfa',
    description:
      'Intensive full-stack web development certification covering modern JavaScript, React, Node.js, and database design — launching the journey into professional development.',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#6ee7f7] text-sm font-mono">06.</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">Education</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </div>

        <h2
          className="text-4xl font-bold text-[#e2e8f0] mb-12"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Academic <span className="gradient-text">Foundation</span>
        </h2>

        <div className="space-y-6">
          {education.map((edu, idx) => (
            <div key={idx} className="card-glow rounded-2xl bg-[#111118] p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-mono"
                      style={{
                        color: edu.statusColor,
                        background: `${edu.statusColor}15`,
                        border: `1px solid ${edu.statusColor}30`,
                      }}
                    >
                      {edu.status}
                    </span>
                  </div>
                  <h3
                    className="text-lg font-bold text-[#e2e8f0] mb-1"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {edu.degree}
                  </h3>
                  <p className="text-[#6ee7f7] font-medium text-sm mb-3">{edu.institution}</p>
                  <p className="text-[#94a3b8] text-sm leading-relaxed">{edu.description}</p>
                </div>
                <div className="flex-shrink-0">
                  <span className="text-sm text-[#4a4a6a] font-mono">{edu.period}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

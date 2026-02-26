'use client'

const projects = [
  {
    id: '1',
    title: 'Stopwatch',
    image: 'https://mir-s3-cdn-cf.behance.net/projects/404/a6a604151846295.Y3JvcCwxOTk5LDE1NjQsMCwyMTc.png',
    description: 'Interactive timer with start, stop, and reset controls. Clean UI with precise time tracking.',
    tags: ['React', 'CSS', 'Hooks'],
    github: 'https://github.com/pydamnaidudogga/Stopwatch',
    type: 'Frontend',
  },
  {
    id: '2',
    title: 'Drop Down',
    image: 'https://cdn.sanity.io/images/qyzm5ged/blog/506d0e047e8e40b4e67fdcddf28b7f2b1fffc8dd-2138x1200.png',
    description: 'Reusable dropdown component with hover trigger, dynamic item list via props, and auto-close on selection.',
    tags: ['React', 'Props', 'State'],
    github: 'https://github.com/pydamnaidudogga/React-Dropdown',
    type: 'Frontend',
  },
  {
    id: '3',
    title: 'To-Do List',
    image: 'https://clickup.com/blog/wp-content/uploads/2019/01/to-do-list-apps.png',
    description: 'Full-stack task manager with date, category, and description. Tasks persisted in MongoDB with delete on completion.',
    tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    github: 'https://github.com/pydamnaidudogga/TODO-List',
    type: 'Full Stack',
  },
  {
    id: '4',
    title: 'Meals App',
    image: 'https://is1-ssl.mzstatic.com/image/thumb/Purple112/v4/b1/ff/62/b1ff623a-7bf8-83e8-c15d-17fc0017fd7a/AppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg',
    description: 'Meal search app with previous search suggestions, favorites management, and delete functionality.',
    tags: ['React', 'API', 'LocalStorage'],
    github: 'https://github.com/pydamnaidudogga/Meal-Finde',
    type: 'Frontend',
  },
  {
    id: '5',
    title: 'CSV Viewer',
    image: 'https://play-lh.googleusercontent.com/nI4Y6Dcxxy6nbbyCBrdmUJA_W4Hg9jVJ82ARi9gS0u96gYbeU3Y7FmbxdxC4BO39ib4',
    description: 'Upload, list, and search CSV files with column-level filtering, sort options, and frontend + server-side validation.',
    tags: ['React', 'Node.js', 'File Upload', 'Validation'],
    github: 'https://github.com/pydamnaidudogga/CSV-Viewer',
    type: 'Full Stack',
  },
  {
    id: '6',
    title: 'Ecommerce API',
    image: 'https://www.softacom.com/wp-content/uploads/2024/06/Web-API-project-dotNET-jpg.webp',
    description: 'RESTful product CRUD API — create, read, update, and delete products with clean endpoint design.',
    tags: ['Node.js', 'Express', 'REST API', 'CRUD'],
    github: 'https://github.com/pydamnaidudogga/Ecommerce-API',
    type: 'Backend',
  },
  {
    id: '7',
    title: 'Polling System API',
    image: 'https://www.softacom.com/wp-content/uploads/2024/06/Web-API-project-dotNET-jpg.webp',
    description: 'Poll creation API with questions, options, and vote tracking. Conditional delete rules prevent data loss on voted items.',
    tags: ['Node.js', 'Express', 'MongoDB', 'REST API'],
    github: 'https://github.com/pydamnaidudogga/PollingSystemAPI',
    type: 'Backend',
  },
  {
    id: '8',
    title: 'Placement Cell App',
    image: 'https://ipubuzz.com/wp-content/uploads/2020/08/placement2.jpg',
    description: 'Employee portal for managing students and interview scheduling. Allocate students to interviews and mark result status inline.',
    tags: ['ViewJS', 'Node.js', 'MongoDB', 'Auth'],
    github: 'https://github.com/pydamnaidudogga/Placement-Cell-App',
    type: 'Full Stack',
  },
  {
    id: '9',
    title: 'Vaccine Register API',
    image: 'https://www.softacom.com/wp-content/uploads/2024/06/Web-API-project-dotNET-jpg.webp',
    description: 'Vaccine slot booking system with user registration, admin login, slot management, and registered users list.',
    tags: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Admin'],
    github: 'https://github.com/pydamnaidudogga/Backend_API_Vaccine_Rigister',
    type: 'Backend',
  },
]

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  Frontend: { bg: 'rgba(110,231,247,0.08)', text: '#6ee7f7', border: 'rgba(110,231,247,0.2)' },
  Backend: { bg: 'rgba(167,139,250,0.08)', text: '#a78bfa', border: 'rgba(167,139,250,0.2)' },
  'Full Stack': { bg: 'rgba(168,255,120,0.08)', text: '#a8ff78', border: 'rgba(168,255,120,0.2)' },
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6 bg-[#111118]/40">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[#6ee7f7] text-sm font-mono">03.</span>
          <span className="text-xs uppercase tracking-[0.2em] text-[#4a4a6a]">Projects</span>
          <div className="flex-1 h-px bg-[#1e1e2e]" />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <h2
            className="text-4xl font-bold text-[#e2e8f0] leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Things I&apos;ve <span className="gradient-text">Built</span>
          </h2>
          <a
            href="https://github.com/pydamnaidudogga"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-[#94a3b8] hover:text-[#6ee7f7] transition-colors flex-shrink-0"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            View all on GitHub
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => {
            const typeStyle = typeColors[project.type]
            return (
              <div
                key={project.id}
                className="card-glow rounded-2xl bg-[#111118] overflow-hidden flex flex-col group"
              >
                {/* Image */}
                <div className="relative h-44 overflow-hidden bg-[#16161f]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      target.parentElement!.style.background = '#16161f'
                    }}
                  />
                  {/* Type badge */}
                  <div className="absolute top-3 left-3">
                    <span
                      className="text-xs px-2 py-1 rounded-md font-mono backdrop-blur-sm"
                      style={{
                        color: typeStyle.text,
                        background: typeStyle.bg,
                        border: `1px solid ${typeStyle.border}`,
                      }}
                    >
                      {project.type}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3
                    className="text-base font-bold text-[#e2e8f0] mb-2"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#94a3b8] leading-relaxed mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span key={tag} className="skill-tag text-xs">{tag}</span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#1e1e2e]">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#94a3b8] hover:text-[#6ee7f7] transition-colors"
                    >
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                      </svg>
                      Source Code
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-xs text-[#6ee7f7] hover:underline"
                    >
                      View
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M7 17L17 7M17 7H7M17 7v10" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

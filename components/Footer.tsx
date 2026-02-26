export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-[#1e1e2e]">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded bg-gradient-to-br from-[#6ee7f7] to-[#a78bfa] flex items-center justify-center text-[#0a0a0f] font-bold text-xs font-mono">
            PD
          </span>
          <span className="text-sm text-[#4a4a6a]">
            Pydamnaidu Dogga · Full Stack Engineer
          </span>
        </div>
        <p className="text-xs text-[#4a4a6a] font-mono">
          Built with Next.js · TypeScript · Tailwind CSS
        </p>
      </div>
    </footer>
  )
}

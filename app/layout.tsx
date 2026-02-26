import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Pydamnaidu Dogga — Full Stack Engineer',
  description: 'Full Stack Engineer (MERN) specializing in scalable web apps, API design, and blockchain integrations. 3+ years building production-grade platforms.',
  keywords: ['Full Stack Developer', 'MERN Stack', 'React', 'Node.js', 'TypeScript', 'MongoDB'],
  authors: [{ name: 'Pydamnaidu Dogga' }],
  openGraph: {
    title: 'Pydamnaidu Dogga — Full Stack Engineer',
    description: 'Full Stack Engineer building scalable, customer-facing web platforms.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  )
}

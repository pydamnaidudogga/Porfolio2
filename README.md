# Pydamnaidu Dogga — Portfolio

A modern, dark-theme developer portfolio built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## ✨ Features

- Dark theme with animated gradient accents
- Typewriter hero with dynamic role cycling
- Smooth scroll reveal animations
- Cursor glow effect (desktop)
- Fully responsive (mobile-first)
- Production-ready, SEO optimized

## 🚀 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Visit: [http://localhost:3000](http://localhost:3000)

## 📦 Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm install -g vercel
vercel login
vercel
# Follow prompts — framework will be auto-detected as Next.js
```

### Option 2: GitHub + Vercel Dashboard
1. Push this project to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Done! Your site is live. 🎉

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Syne (display) + DM Sans (body) + JetBrains Mono (code)
- **Deployment**: Vercel

## 📁 Structure

```
portfolio/
├── app/
│   ├── globals.css      # Global styles + animations
│   ├── layout.tsx       # Root layout + metadata
│   └── page.tsx         # Main page
├── components/
│   ├── Nav.tsx          # Fixed navigation
│   ├── Hero.tsx         # Hero with typewriter
│   ├── About.tsx        # About + code snippet card
│   ├── Experience.tsx   # Timeline experience
│   ├── Skills.tsx       # Skill grid cards
│   ├── Achievements.tsx # Impact metrics
│   ├── Education.tsx    # Education timeline
│   ├── Contact.tsx      # Contact section
│   ├── Footer.tsx       # Footer
│   ├── CursorGlow.tsx   # Mouse cursor effect
│   └── ScrollReveal.tsx # Intersection observer
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── next.config.js
```

## ✏️ Customization

- **Update content**: Edit the data arrays in each component file
- **Change colors**: Modify CSS variables in `globals.css` and `tailwind.config.ts`
- **Add sections**: Create a new component and import it in `app/page.tsx`

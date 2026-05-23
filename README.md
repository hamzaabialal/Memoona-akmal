# Memoona Akmal · Portfolio

A modern, 3D-animated portfolio built with **Next.js 14**, **React Three Fiber**, **Framer Motion**, and **Tailwind CSS**.

## 🚀 Quick start

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## 🛠 Build

```bash
npm run build
npm start
```

## ☁️ Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to <https://vercel.com/new> and import the repo.
3. Vercel auto-detects Next.js — just click **Deploy**.

No environment variables required.

## 📁 Structure

```
app/
├── layout.tsx               # root layout (fonts, loader, cursor, smooth scroll)
├── page.tsx                 # all sections composed here
├── globals.css              # design tokens + component styles
└── components/
    ├── Cursor.tsx            # custom magnetic cursor
    ├── Loader.tsx            # animated entry loader
    ├── SmoothScroll.tsx      # Lenis-driven scroll
    ├── Navigation.tsx        # glass nav with hide-on-scroll
    ├── Reveal.tsx            # text reveal + section titles
    ├── TiltCard.tsx          # 3D tilt with glow
    ├── MagneticButton.tsx    # cursor-pulling button
    ├── CountUp.tsx           # animated number counter
    ├── Marquee.tsx           # generic infinite marquee
    ├── MarqueeStrip.tsx      # pre-styled tech/service strips
    ├── SectionDivider.tsx    # scroll-parallax text divider
    ├── ProjectVisual.tsx     # smart visual: image or SVG mockup
    ├── three/                # React Three Fiber scenes
    │   ├── BackgroundScene.tsx
    │   ├── HeroScene.tsx
    │   ├── AboutScene.tsx
    │   └── ContactScene.tsx
    └── sections/             # page sections
        ├── Hero.tsx
        ├── StatsStrip.tsx
        ├── About.tsx
        ├── Skills.tsx
        ├── TechStack.tsx
        ├── Experience.tsx
        ├── Work.tsx
        ├── Process.tsx
        ├── Services.tsx
        ├── Testimonials.tsx
        └── Contact.tsx

public/projects/             # project screenshots
```

## 🎨 Design tokens (in `globals.css` & `tailwind.config.ts`)

- `--pink`  `#ff2d87`
- `--violet` `#a855f7`
- `--cyan`  `#22d3ee`
- `--gold`  `#ffd66b`
- Display serif: **Fraunces** · Sans: **Inter** · Mono: **JetBrains Mono**

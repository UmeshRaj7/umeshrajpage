# Umesh Raj Reddy — Portfolio

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-ff0055?style=flat-square&logo=framer)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?style=flat-square&logo=vercel)

> **Cinematic, dark-themed personal brand site for Umesh Raj Reddy — Technical Architect & AI-First Engineer.**  
> 9+ years of engineering. 3M+ users impacted. Mobile · Backend · AI.

🌐 **Live:** [umeshraj.vercel.app](https://umeshraj.vercel.app/)  
💼 **LinkedIn:** [linkedin.com/in/umesh-raj-425b00135](https://www.linkedin.com/in/umesh-raj-425b00135/)  
🐙 **GitHub:** [github.com/UmeshRaj7](https://github.com/UmeshRaj7)

---

## About

This is not a generic developer portfolio. It is a personal brand experience — built with intention, shipped with care. Every section has a purpose, every animation has a reason, and every line of content reflects real work.

**Who I am:**  
Technical Architect and full-stack engineer with deep expertise across mobile (Flutter/Android), backend (Java/Spring Boot), and AI systems. Built and shipped production applications serving 3M+ users. Led cross-functional engineering teams of 8+.

---

## Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Next.js 16 App Router (no Pages Router) |
| **Language** | TypeScript — strict mode |
| **Styling** | Tailwind CSS v4 (CSS-based config) |
| **Animation** | Framer Motion 12 |
| **UI Components** | shadcn/ui (base-nova style) |
| **3D** | React Three Fiber + @react-three/drei |
| **Fonts** | Space Grotesk · Inter · JetBrains Mono |
| **Icons** | lucide-react |
| **Email** | Web3Forms |
| **Deployment** | Vercel |

---

## Sections

| # | Section | Description |
|---|---------|-------------|
| 1 | **Hero** | 3D particle field, staggered word reveal, portrait with glow border |
| 2 | **About** | Identity, capabilities, stats (9+ yrs · 3M+ users · 10+ apps) |
| 3 | **Skills** | 6 domains — Mobile, Backend, AI, Data & Infra, Web, Architecture |
| 4 | **Journey** | Horizontal scroll timeline with cinematic fire transitions |
| 5 | **Experience** | 3 roles across 9 years — Narayana Health, UIPEP, Data Diversity |
| 6 | **Projects** | 5 featured — NH Care (1M+ users), Kiosk (₹20Cr/mo), Kings Hospital, ICU |
| 7 | **Education** | MCA (Manipal) · BCA (Bangalore) · PUC |
| 8 | **Certifications** | Android Developer Program · Python Development (Udemy) |
| 9 | **Repos** | Open source GitHub repositories |
| 10 | **Writing** | Medium articles and technical posts |
| 11 | **Personal** | Beyond the code — interests and life |
| 12 | **Contact** | Live contact form (Web3Forms) + social links |
| 13 | **Resume** | One-click PDF resume download |

---

## Skills

**Mobile:** Flutter · Dart · Android · iOS  
**Backend:** Java · Spring Boot · REST APIs · Node.js · GraphQL · gRPC  
**AI & Automation:** LLM Integration · AI Agents · Prompt Engineering · LangChain  
**Data & Infra:** PostgreSQL · MySQL · Redis · Firebase · Docker · GCP · AWS  
**Web:** Next.js · TypeScript · Flutter Web  
**Architecture:** System Design · Technical Leadership · Engineering Mentorship · Agile

---

## Animations & Visual Features

- **Cinematic intro** — full-screen curtain/eye reveal on first load
- **3D particle field** — React Three Fiber, lazy-loaded, performant
- **Scroll-triggered entrances** — directional per section (fade, slide, scale)
- **Horizontal scroll journey** — fire-transition timeline
- **Bit mascot** — animated floating face with per-section expressions and speech bubbles
- **Glitch image effect** — RGB split on hover for project/portrait images
- **Glossy card shine** — diagonal light sweep on hover
- **Animated counters** — stats count up on scroll into view
- **Text scramble** — matrix-style character reveal
- **Mouse-follow glow** — cards track cursor with ambient light
- **Glass morphism** — backdrop-blur surfaces throughout
- **Reduced motion** — all animations respect `prefers-reduced-motion`

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
src/
  app/              → Root layout, page, global CSS
  components/
    layout/         → Header, Footer
    sections/       → 13 page sections
    shared/         → Primitives — GlowCard, BitMascot, GlitchImage, etc.
    three/          → React Three Fiber — ParticleField, Scene
    ui/             → shadcn/ui components
  config/           → siteConfig, navItems
  data/             → All content — edit here, never in JSX
  hooks/            → useActiveSection, useMousePosition, useScrollProgress, etc.
  lib/              → cn() utility
  styles/           → Framer Motion variants, font definitions
  types/            → TypeScript interfaces
```

---

## Environment Variables

Create a `.env.local` file:

```env
# Web3Forms — get your key at https://web3forms.com/
NEXT_PUBLIC_WEB3FORMS_KEY=your_key_here

# Site URL (used for OG metadata)
NEXT_PUBLIC_SITE_URL=https://umeshrajreddy.dev
```

On Vercel, add both variables under **Project → Settings → Environment Variables**.

---

## Content Updates

All content lives in `src/data/` — no JSX changes needed for copy updates.

| What to update | File |
|----------------|------|
| Profile & bio | `src/data/profile.ts` |
| Work experience | `src/data/experience.ts` |
| Featured projects | `src/data/projects.ts` |
| Skills & domains | `src/data/skills.ts` |
| Open source repos | `src/data/repos.ts` |
| Articles / writing | `src/data/articles.ts` |
| Personal interests | `src/data/personal.ts` |
| Education | `src/data/education.ts` |
| Certifications | `src/data/certifications.ts` |
| Site name / URLs | `src/config/site.ts` |

---

## Build & Deploy

```bash
npm run build      # production build
npm run lint       # lint check

npx vercel         # deploy to Vercel
```

Every `git push` to `main` triggers an automatic Vercel deploy.

---

## Image Assets

Replace placeholder images in `public/images/`:

| File | Purpose | Recommended size |
|------|---------|-----------------|
| `hero-portrait.png` | Hero section portrait | 800×1000px |
| `about-photo.jpg` | About section photo | 1200×800px |
| `avatar.png` | Small headshot / badges | 200×200px |

Place your `resume.pdf` at `public/resume.pdf` for the download button.

---

*Built with intention. Shipped with care.*

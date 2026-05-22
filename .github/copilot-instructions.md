# GitHub Copilot Instructions — Umesh Raj Portfolio

## Project Overview
This is a personal portfolio website for Umesh Raj Reddy — a Technical Architect and AI-First Engineer. It is built with Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion, shadcn/ui, and React Three Fiber.

The goal is a **cinematic, premium, dark-themed personal brand site** — not a generic resume page.

---

## Stack
- **Framework:** Next.js 16 App Router (no Pages Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 (CSS-based config, no tailwind.config.js)
- **Animation:** Framer Motion
- **UI Components:** shadcn/ui (base-nova style)
- **3D:** React Three Fiber + @react-three/drei (used sparingly)
- **Fonts:** Space Grotesk (display), Inter (body), JetBrains Mono (mono)
- **Icons:** lucide-react
- **Deployment:** Vercel

---

## Folder Structure
```
src/
  app/              → Next.js App Router pages and layout
  components/
    layout/         → Header, Footer (site-wide shell)
    sections/       → Full page sections (Hero, About, Skills, etc.)
    shared/         → Small reusable primitives (GlowCard, SectionLabel, etc.)
    three/          → React Three Fiber components (Scene, ParticleField)
    ui/             → shadcn/ui auto-generated components
  config/           → Site-wide constants (siteConfig, navItems)
  data/             → Content data files (profile, experience, projects, skills, etc.)
  hooks/            → Custom React hooks
  lib/              → Utility functions (cn, etc.)
  styles/           → animations.ts (Framer Motion variants), fonts.ts
  types/            → TypeScript interfaces
```

All content lives in `src/data/`. UI never hardcodes copy.

---

## Design System

### Colors (CSS variables — always use these, never raw hex in components)
- `var(--brand-bg)` — page background `#050810`
- `var(--brand-surface)` — card/surface `#0B0F1A`
- `var(--brand-border)` — border `#162033`
- `var(--brand-accent)` — primary accent (cyan) `#00C6FF`
- `var(--brand-accent-violet)` — secondary accent `#7928CA`
- `var(--brand-text)` — primary text `#E8EDF5`
- `var(--brand-text-secondary)` — secondary text `#8A95AA`
- `var(--brand-text-muted)` — muted text `#4A5568`

### Typography classes (defined in globals.css — use these)
- `.heading-xl` — hero headlines
- `.heading-lg` — section headlines
- `.heading-md` — subsection headlines
- `.heading-sm` — card titles
- `.label-mono` — section labels, badges, mono accents

### Effect classes
- `.glass-card` — glassmorphism card
- `.glow-accent` — cyan glow shadow
- `.text-gradient-primary` — cyan → violet gradient text
- `.section-container` — max-width centered container
- `.section-padding` — consistent vertical padding

### Animation variants (import from `@/styles/animations`)
- `fadeInUp`, `fadeIn`, `staggerContainer`, `staggerItem`
- `scaleIn`, `slideInLeft`, `slideInRight`
- `maskRevealX`, `glowPulse`

Always use `<AnimatedSection>` from `@/components/shared/AnimatedSection` for scroll-triggered entrances.

---

## Coding Rules

### DO
- Use CSS variables (`var(--brand-*)`) for all colors in components
- Use shared components: `GlowCard`, `SectionLabel`, `GradientText`, `AnimatedSection`
- Import all content from `src/data/` — never hardcode copy in JSX
- Use `cn()` from `@/lib/utils` for conditional classnames
- Add `"use client"` only when the component uses hooks or browser APIs
- Keep Server Components as the default
- Use `AnimatedSection` for scroll entrances — do not create one-off motion divs
- Keep Framer Motion animations subtle and purposeful
- Use `clamp()` for responsive font sizes
- Export named functions (not default arrow functions) for components

### DON'T
- Don't hardcode hex colors in JSX or component files
- Don't create new animation variants — extend `src/styles/animations.ts`
- Don't use Three.js outside `src/components/three/`
- Don't add `useEffect` for things that can be done server-side
- Don't create wrapper components for single uses
- Don't use inline styles unless strictly necessary (e.g. dynamic values)
- Don't add dependencies without asking — the stack is intentionally minimal
- Don't over-animate — motion is accent, not spectacle
- Don't use `any` type in TypeScript
- Don't make components that mix layout concerns with data concerns

---

## Section Building Pattern

Each section in `src/components/sections/` follows this shape:

```tsx
// src/components/sections/AboutSection.tsx
import { SectionLabel } from "@/components/shared/SectionLabel";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section id="about" className="section-padding border-t border-[var(--brand-border)]">
      <div className="section-container">
        <AnimatedSection>
          <SectionLabel>Identity</SectionLabel>
          {/* content here */}
        </AnimatedSection>
      </div>
    </section>
  );
}
```

Rules:
- Each section gets its own file in `src/components/sections/`
- Section is a Server Component unless it needs interactivity
- Always wrap content in `<AnimatedSection>` for scroll entrance
- Always use `section-container` for max-width + padding
- Always use `section-padding` for vertical spacing
- Always add `id` matching the nav item href

---

## UX Principles

- **Every section must have a clear visual hierarchy:** label → headline → content
- **Scroll flow is the story** — each section builds on the last
- **Hover states must be present** on all interactive elements
- **Mobile-first** — design for 375px width, scale up
- **Reduce motion support** — all animations respect `useReducedMotion()`
- **Focus states must be visible** — keyboard accessible
- **No layout shift** — reserve space for dynamic content

---

## Performance Rules
- Three.js scenes must be lazy-loaded with `Suspense`
- Heavy components use `dynamic()` with `{ ssr: false }`
- Images use `next/image` with explicit `width` and `height`
- No unused imports
- No barrel exports that pull in heavy packages unnecessarily

---

## What This Site Is NOT
- Not a multi-page app (single scrollable page)
- Not a blog (writing section just shows article cards)
- Not a dashboard
- Not a generic template
- Not a resume PDF converted to HTML

---

## Tone of Copy
- Confident, not arrogant
- Direct, not dry
- Warm, not casual
- Technical, not jargon-heavy
- Show depth, don't list everything

# Agent Instructions — Umesh Raj Portfolio

## What this project is
A premium, cinematic personal portfolio website for **Umesh Raj Reddy** — Technical Architect and AI-First Engineer. Built with Next.js 16 App Router, TypeScript, Tailwind CSS v4, Framer Motion, shadcn/ui, and React Three Fiber.

This is **not** a generic developer portfolio. It is a personal brand experience — cinematic, dark-themed, AI-first, and premium.

---

## Before writing any code

1. Read `src/data/` to understand what content exists — never invent new content structures
2. Read `src/types/index.ts` to understand available interfaces
3. Read `src/styles/animations.ts` before creating any motion code
4. Check `src/components/shared/` before creating new primitive components
5. Check `.github/copilot-instructions.md` for detailed coding rules

---

## Phase Plan

| Phase | Scope |
|-------|-------|
| ✅ 1 | Project setup, design system, foundations, data layer, shared components |
| 2 | Hero section (animated, with particle field, staggered text entrance) |
| 3 | About / Identity section |
| 4 | Skills section |
| 5 | Experience timeline |
| 6 | Projects section |
| 7 | Repos + Writing sections |
| 8 | Personal layer + Contact |
| 9 | Motion polish + responsiveness |
| 10 | Vercel deployment prep |

---

## Agent Behaviour Rules

### Scope
- Only build what the current phase asks for
- Do not implement future phases speculatively
- Do not refactor completed code unless instructed

### Code quality
- Production-grade TypeScript — no `any`, no loose types
- All content from `src/data/` — never hardcode copy in JSX
- All colors via CSS variables — never raw hex in component files
- All section entrances via `<AnimatedSection>` — no one-off motion divs
- Use existing shared components before creating new ones

### Architecture
- Sections live in `src/components/sections/`
- Each section is a Server Component by default
- Add `"use client"` only when hooks/browser APIs are needed
- Three.js only in `src/components/three/`, always lazy-loaded

### Animation
- Use variants from `src/styles/animations.ts`
- Subtle and purposeful — not excessive
- Always handle `useReducedMotion()`

### Do not
- Over-engineer with abstractions for one-time use
- Add dependencies without explicit instruction
- Use inline styles except for dynamic values (e.g., radial gradient positions)
- Create barrel files that import heavy packages
- Add comments explaining obvious code

---

## Design tokens quick reference

| Token | Value | Use |
|-------|-------|-----|
| `--brand-bg` | `#050810` | Page background |
| `--brand-surface` | `#0B0F1A` | Cards, panels |
| `--brand-border` | `#162033` | Borders |
| `--brand-accent` | `#00C6FF` | Primary accent (cyan) |
| `--brand-accent-violet` | `#7928CA` | Secondary accent |
| `--brand-text` | `#E8EDF5` | Primary text |
| `--brand-text-secondary` | `#8A95AA` | Secondary text |
| `--brand-text-muted` | `#4A5568` | Muted / disabled text |

## CSS utility classes quick reference

| Class | Purpose |
|-------|---------|
| `.heading-xl` | Hero headlines |
| `.heading-lg` | Section headlines |
| `.heading-md` | Sub-section headlines |
| `.label-mono` | Section labels, badges |
| `.glass-card` | Glassmorphism surface |
| `.text-gradient-primary` | Cyan→violet gradient text |
| `.section-container` | Max-width + horizontal padding |
| `.section-padding` | Consistent vertical block padding |
| `.grid-pattern` | Background grid lines |


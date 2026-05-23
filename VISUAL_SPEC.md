# Portfolio Visual Spec — Umesh Raj Reddy

## Vision
AI-First Engineer portfolio with futuristic digital experience, immersive animations, and interactive browsing.

---

## Reference Sites Analyzed
1. **matveyan.com** — Numbered sections, glitch hover, tags, financial ticker
2. **rishabh-upadhyay.com** — Philosophy copy, experimental layout, floating elements
3. **juanmora.co** — GSAP/Lenis smooth scroll, micro-interactions, tech stack footer
4. **mina-massoud.com** — Japanese theme, dual numbering, hover-reveal, frame animations

---

## Core Features

### 1. Animated Mascot "Bit"
- Floating face (rounded rect, eyes + mouth)
- Expressions: neutral, blink, smile, shock, wink, thinking
- **NOT fixed** — moves to different positions per section
- Speech bubbles with section context
- Idle blink (every 3-4s)

**Position per section:**
| Section | Bit Position | Expression | Bubble |
|---------|--------------|------------|--------|
| Hero | Bottom-right | Excited (wide eyes) | "Welcome!" |
| About | Left side | Warm smile | "That's me" |
| Skills | Top-right | Scanning | "My toolkit" |
| Experience | Bottom-left | Thinking | "The journey" |
| Projects | Right side | Sparkle | "My best work" |
| Repos | Top-left | Curious | "Open source" |
| Writing | Bottom-center | Reading | "My thoughts" |
| Personal | Left side | Wink | "Beyond code" |
| Contact | Center-right | Happy | "Let's talk!" |

---

### 2. Section Layout Directions
Each section has unique entrance/layout direction:

| Section | Layout | Reveal Direction | Content Alignment |
|---------|--------|------------------|-------------------|
| Hero | Center | Fade in + 3D particles | Center |
| About | Asymmetric | Slide from LEFT | Left-heavy |
| Skills | Grid | Stagger from BOTTOM | Center |
| Experience | Timeline | Slide from RIGHT | Right-aligned |
| Projects | Cards | Alternate LEFT/RIGHT per card | Varied |
| Repos | List | Slide from LEFT | Left-aligned |
| Writing | Cards | Slide from RIGHT | Right-aligned |
| Personal | Gallery | Scale up from CENTER | Center |
| Contact | CTA | Fade up | Center |

---

### 3. Landing / Hero
- 3D intro animation (particles coalesce into form)
- Bold headline with staggered word reveal
- Floating particles background (React Three Fiber)
- Photo with glow border or 3D depth effect
- Bit mascot appears with "Welcome!" bubble

---

### 4. Hover Effects
| Element | Effect |
|---------|--------|
| Project images | Glitch/flicker (RGB split + clip-path) |
| Cards | Glossy shine sweep (diagonal light) |
| Buttons | Scale 1.02 + cyan glow pulse |
| Links | Underline slide from left |
| Avatar photos | Subtle scale + glow |

---

### 5. Photos Integration
| Location | Photo Type | Effect |
|----------|------------|--------|
| Hero | Portrait headshot | 3D depth / glow border |
| About | Larger professional photo | Parallax on scroll |
| Personal | Lifestyle/casual photos | Gallery with hover zoom |
| Scattered | Small avatar badges | Near quotes or CTAs |

---

### 6. Visual Effects
- **Glassmorphism** — `backdrop-blur` cards with subtle borders
- **Glossy shine** — Diagonal light sweep on hover
- **Ambient glow** — Soft cyan/violet gradients behind sections
- **Grid pattern** — Subtle background lines
- **Particle field** — Floating dots in hero (performant)

---

## Motion Language

### Timing
| Animation | Duration | Easing |
|-----------|----------|--------|
| Page load intro | 1.5s | ease-out |
| Section reveal | 0.6s | ease-out |
| Bit position change | 0.8s | ease-in-out |
| Hover effects | 0.3s | ease |
| Stagger delay | 0.1s | — |

### Direction Variants
```typescript
// Add to src/styles/animations.ts

export const slideFromLeft = {
  hidden: { x: -100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export const slideFromRight = {
  hidden: { x: 100, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export const slideFromBottom = {
  hidden: { y: 60, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

export const scaleFromCenter = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};
```

---

## Bit Mascot Specification

### Visual Design
```
  ╭───────────────╮
  │   ◉       ◉   │   ← eyes (can change shape)
  │               │
  │      ⌣       │   ← mouth (can change shape)
  ╰───────────────╯
  
  Glow: var(--brand-accent) subtle shadow
  Size: ~80px wide
  Corner radius: 16px
```

### Expression States
| State | Left Eye | Right Eye | Mouth | Trigger |
|-------|----------|-----------|-------|---------|
| neutral | ◉ | ◉ | — | Default |
| blink | — | — | — | Every 3-4s |
| smile | ◠ | ◠ | ⌣ | Happy sections |
| excited | ⊙ | ⊙ | ○ | Hero entrance |
| wink | ◉ | — | ⌣ | CTA hover |
| thinking | ◉ | ◉ (looking up) | — | Experience |
| curious | ◉→ | ◉→ | — | Repos |

### Movement System
- Absolute positioned within viewport
- Smooth transition on scroll to section
- Positions defined as: `top/bottom` + `left/right` + offset values
- Float animation: continuous `y: [0, -8, 0]` loop

---

## Implementation Checklist

### Phase 1: Foundation
- [x] Add directional variants to `animations.ts`
- [x] Update `AnimatedSection` to accept direction prop
- [x] Create `BitMascot` component

### Phase 2: Core Features  
- [x] Implement Bit with all expressions
- [x] Add position system (scroll-aware)
- [x] Create `GlitchImage` component
- [x] Create `GlossyCard` component

### Phase 3: Section Updates
- [x] Hero: 3D landing + Bit welcome + floating portrait
- [x] About: Left-aligned + slide from left + photo with glitch
- [x] Skills: Bottom stagger + domain colors
- [x] Experience: Right-aligned + slide from right
- [x] Projects: Alternating card directions + GlossyCard
- [x] Remaining sections with unique directions and colors

### Phase 4: Polish
- [x] Photo integration (Hero + About)
- [x] Section numbering (01, 02...) with outline stroke style
- [x] Timing/easing refinement
- [x] Animated counters for stats
- [x] Mouse-follow glow on cards
- [x] Section gradient backgrounds
- [x] Active nav indicator
- [ ] Mobile responsiveness (needs testing)
- [x] Reduced motion support

---

## Files to Modify/Create

| File | Action |
|------|--------|
| `src/styles/animations.ts` | Add directional variants |
| `src/components/shared/AnimatedSection.tsx` | Add direction prop |
| `src/components/shared/BitMascot.tsx` | **CREATE** |
| `src/components/shared/GlitchImage.tsx` | **CREATE** |
| `src/components/shared/GlossyCard.tsx` | **CREATE** |
| `src/components/sections/*.tsx` | Update with directions |
| `src/hooks/useActiveSection.ts` | **CREATE** (for Bit positioning) |

---

## Image Assets (public/images/)

### Placeholders to Replace

| Path | Replace With | Dimensions |
|------|--------------|------------|
| `/images/hero-portrait.svg` → `.png` | Your portrait | 800x1000px |
| `/images/about-photo.svg` → `.jpg` | Professional photo | 1200x800px |
| `/images/avatar.svg` → `.png` | Small headshot | 200x200px |
| `/images/personal-1.svg` → `.jpg` | Lifestyle photo | 800x600px |
| `/images/personal-2.svg` → `.jpg` | Lifestyle photo | 800x600px |

### Generated Assets (ready to use)

| Path | Purpose |
|------|---------|
| `/images/noise.svg` | Glitch effect overlay texture |
| `/images/grid-pattern.svg` | Background grid pattern |

See `public/images/README.md` for full replacement guide.

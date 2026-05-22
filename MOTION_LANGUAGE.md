# MOTION LANGUAGE
## Cinematic Motion System for the Umesh Raj Portfolio

---

## INSPIRATION SOURCES

| Source | Motion Quality to Learn |
|--------|------------------------|
| **Lusion.co** | Scroll-driven choreography, spatial transitions, weight and intention |
| **Awwwards immersive sites** | Pacing, restraint, meaningful reveals |
| **Film title sequences** | Typography animation, dramatic timing, build-up |
| **Apple product reveals** | Weighted motion, deliberate timing, premium feel |
| **Museum installations** | Environmental responses, subtle ambient life |

---

## PART I: MOTION PHILOSOPHY

### Core Belief

Motion is not decoration. Motion is **storytelling**.

Every animation must answer: *"What narrative does this movement tell?"*

If an animation doesn't serve meaning, remove it.

### The Hierarchy of Motion Purpose

| Priority | Purpose | Example |
|----------|---------|---------|
| **1. Guide** | Direct attention, show what matters | Headline mask reveal |
| **2. Orient** | Establish space, create depth | Parallax layers |
| **3. Connect** | Link elements, show relationships | Section transitions |
| **4. Respond** | Acknowledge interaction | Hover states |
| **5. Breathe** | Create life, avoid sterility | Ambient drift |

### Motion Principles

| Principle | Description | Anti-Pattern |
|-----------|-------------|--------------|
| **Intention** | Every movement has purpose and direction | Random floating |
| **Weight** | Elements have mass; large things move slower | Everything same speed |
| **Restraint** | Less motion, more impact | Animate everything |
| **Continuity** | Motion flows, doesn't jump | Discrete disconnected animations |
| **Atmosphere** | Motion creates environment | Motion as afterthought |
| **Breath** | Stillness is valid; allow pauses | Constant movement |
| **Earned** | Dramatic motion is rare, therefore powerful | Dramatic everything |

### The "One Moment" Rule

Each section gets **one memorable motion moment**. Not ten small animations — one that matters.

| Section | The One Moment |
|---------|----------------|
| Hero | Name reveals with mask animation |
| About | Quote text unveils horizontally |
| Skills | Constellation forms from scattered dots |
| Experience | Timeline draws as you scroll |
| Projects | Project image scales into focus |
| Repos | Terminal text types in |
| Writing | Featured article slides into position |
| Personal | Warm glow expands |
| Contact | Email address fades in with authority |

---

## PART II: TRANSITION TIMING PHILOSOPHY

### Time as Emotional Tool

Speed communicates emotion:

| Speed | Emotional Quality | Use Case |
|-------|-------------------|----------|
| **Very slow (1.5-2.5s)** | Dramatic, important, cinematic | Hero headline, major reveals |
| **Slow (0.8-1.2s)** | Deliberate, confident, premium | Section transitions, large elements |
| **Medium (0.5-0.7s)** | Smooth, professional | Card entrances, content reveals |
| **Quick (0.25-0.4s)** | Responsive, acknowledged | Hover states, micro-interactions |
| **Instant (0.1-0.15s)** | Immediate, no friction | Focus states, button presses |

### Timing Ratios

**The Golden Timing Rule:** Large elements take 2x the duration of small elements.

| Element Size | Base Duration | With Stagger Delay |
|--------------|---------------|-------------------|
| **Hero headline** | 1.8s | +0s (first) |
| **Section title** | 1.0s | +0s (first) |
| **Paragraph text** | 0.6s | +0.15s |
| **Cards/items** | 0.5s | +0.08s per item |
| **Tags/badges** | 0.3s | +0.04s per item |
| **Icons** | 0.25s | +0.03s per item |

### Delay Philosophy

**Delays create narrative.** The order of appearance tells a story.

| Sequence Pattern | Effect | Use Case |
|------------------|--------|----------|
| **Hierarchical** | Title → subtitle → body → details | Standard content |
| **Focal point first** | Key element → supporting elements | Hero, statements |
| **Outside-in** | Edges → center | Constellation, grids |
| **Inside-out** | Center → edges | Expanding elements |
| **Wave** | Left→right or top→bottom | Lists, timelines |

### The "Hold" Technique

Before secondary elements appear, **hold** on the primary element.

```
Timeline:
0.0s    — Primary element begins animating
1.2s    — Primary element complete
1.2-1.8s — HOLD (nothing happens, let it breathe)
1.8s    — Secondary elements begin
```

---

## PART III: EASING PHILOSOPHY

### Easing as Personality

The easing curve IS the brand's motion personality.

### Primary Easing Curves

| Curve Name | Values | Feel | Use Case |
|------------|--------|------|----------|
| **Cinematic** | `[0.16, 1, 0.3, 1]` | Slow start, smooth deceleration | Hero, major reveals |
| **Smooth** | `[0.4, 0, 0.2, 1]` | Professional, balanced | General transitions |
| **Elegant** | `[0.25, 0.46, 0.45, 0.94]` | Refined, subtle | Hover states |
| **Snappy** | `[0.22, 1, 0.36, 1]` | Quick response | Micro-interactions |
| **Dramatic** | `[0.7, 0, 0.3, 1]` | Anticipation + release | Signature moments |

### Easing Rules

| Rule | Description |
|------|-------------|
| **Ease-out dominant** | Most elements should decelerate into position (settle in) |
| **Ease-in for exits** | Elements accelerate out of frame |
| **No linear** | Linear motion feels mechanical, robotic |
| **No bounce** | Bounce feels playful/casual — wrong for premium |
| **No elastic** | Elastic feels toy-like — wrong for sophistication |
| **Consistent within groups** | All cards in a grid use same easing |

### Easing by Element Type

| Element Type | Easing | Why |
|--------------|--------|-----|
| **Headlines** | Cinematic | Demands attention, theatrical |
| **Body text** | Smooth | Professional, readable |
| **Cards** | Smooth | Consistent, not distracting |
| **Backgrounds** | Cinematic | Slow, atmospheric |
| **Hover states** | Elegant | Refined, immediate |
| **Scroll-driven** | Direct or Smooth | Responsive to input |
| **Ambient** | Sine (CSS) | Organic, endless |

### CSS Easing Variables

```css
:root {
  --ease-cinematic: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --ease-elegant: cubic-bezier(0.25, 0.46, 0.45, 0.94);
  --ease-snappy: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-dramatic: cubic-bezier(0.7, 0, 0.3, 1);
}
```

---

## PART IV: SCROLL CHOREOGRAPHY

### Scroll as Director

Scroll position is not just a trigger — it's a **continuous input** that controls motion.

### Scroll-Driven Motion Types

| Type | Behavior | Implementation |
|------|----------|----------------|
| **Trigger-based** | Animation fires when element enters viewport | `useInView` with threshold |
| **Progress-mapped** | Animation tied directly to scroll position | `useScroll` + `useTransform` |
| **Velocity-responsive** | Animation reacts to scroll speed | `scrollY.getVelocity()` |
| **Direction-aware** | Different behavior scrolling up vs down | Track scrollY delta |

### Scroll Trigger Points

| Trigger | Viewport Position | Use Case |
|---------|-------------------|----------|
| **Early** | Element at 90% of viewport | Background atmosphere changes |
| **Standard** | Element at 70% of viewport | Content reveals |
| **Late** | Element at 50% of viewport | Interactive elements |
| **Centered** | Element at 50% (centered) | Key dramatic moments |

### Scroll Progress Mapping

**Background parallax:**
```
scrollY: 0 → 100vh
translateY: 0 → 150px (0.15 ratio)
```

**Hero exit:**
```
scrollY: 0 → 50vh
scale: 1 → 0.95
opacity: 1 → 0.3
blur: 0 → 8px
```

**Section atmosphere:**
```
scrollY: section top - 100px → section top + 100px
previous atmosphere opacity: 1 → 0
next atmosphere opacity: 0 → 1
```

### Scroll Choreography Patterns

**A. The Approach**
As you scroll toward a section (100px before), atmospheric elements begin changing. Creates anticipation.

**B. The Reveal**
When section enters viewport (30-50% visible), content animates in hierarchically.

**C. The Pass-Through**
While scrolling through section, parallax layers move at different speeds. Creates depth.

**D. The Departure**
As section leaves viewport, content fades/blurs slightly. Previous section recedes.

### Scroll Speed Adaptations

| Scroll Velocity | Site Response |
|-----------------|---------------|
| **Stopped (0)** | Ambient animations increase, idle state triggers |
| **Slow (<100px/s)** | Full animations, rich transitions |
| **Medium (100-500px/s)** | Standard animations |
| **Fast (>500px/s)** | Simplified transitions, key elements only |
| **Very fast (>1000px/s)** | Minimal motion, prevent jank |

---

## PART V: LAYERED MOTION BEHAVIOR

### The Layer System

Motion exists on multiple layers, each with different behavior:

| Layer | Content | Motion Speed | Blur |
|-------|---------|--------------|------|
| **L0: Deep Background** | Base color, gradients | Nearly static | 8px |
| **L1: Atmosphere** | Ambient orbs, textures | Very slow (0.1-0.2x scroll) | 4px |
| **L2: Environment** | Decorative elements, shapes | Slow (0.3-0.5x scroll) | 2px |
| **L3: Content** | Text, cards, images | Standard (1x scroll) | 0px |
| **L4: Foreground** | Overlays, navigation | Slightly fast (1.1x scroll) | 0px |

### Parallax Ratios by Layer

```javascript
const parallaxRatios = {
  deepBackground: 0.05,  // Almost stationary
  atmosphere: 0.15,      // Slow drift
  environment: 0.4,      // Noticeable movement
  content: 1.0,          // Moves with scroll
  foreground: 1.1,       // Slightly faster
};
```

### Layer Interaction Rules

| Rule | Description |
|------|-------------|
| **Background never overtakes** | Deep layers always move slower than shallow layers |
| **Blur increases with distance** | Farther layers are slightly blurred |
| **Opacity decreases with distance** | Farther layers are less prominent |
| **Motion decreases with distance** | Farther layers have less animation complexity |

### Depth Creation Techniques

**A. Scale-based depth:**
```
Near elements: scale 1.0
Far elements: scale 0.95-0.98
```

**B. Position offset:**
```
Near elements: respond immediately to scroll
Far elements: delayed response (50-100ms)
```

**C. Focus simulation:**
```
Active section: sharp
Adjacent sections: 2-4px blur
Distant sections: 6-8px blur
```

---

## PART VI: SPATIAL MOVEMENT RULES

### Space as Canvas

The viewport is not a document — it's a **3D space** that you move through.

### Spatial Movement Types

| Movement | Description | Creates |
|----------|-------------|---------|
| **Toward** | Elements scale up, approach camera | Engagement, focus |
| **Away** | Elements scale down, recede | Departure, context |
| **Across** | Horizontal movement | Journey, progression |
| **Through** | Z-axis movement, layers passing | Immersion, depth |
| **Around** | Orbital, curved paths | Exploration, discovery |

### Scale as Distance

| State | Scale | Meaning |
|-------|-------|---------|
| **Approaching** | 1.05 → 1.0 | Coming into focus |
| **Present** | 1.0 | Active, here now |
| **Departing** | 1.0 → 0.95 | Leaving focus |
| **Distant** | 0.9-0.95 | Background, context |

### Movement Direction Philosophy

| Direction | Emotional Quality | Use Case |
|-----------|-------------------|----------|
| **Up** | Aspiration, growth, reveal | Content entering |
| **Down** | Grounding, settling | Content resting |
| **Left** | Past, origin, departure | Timeline backward |
| **Right** | Future, progress, continuation | Timeline forward |
| **Center-in** | Focus, importance | Key moments |
| **Center-out** | Expansion, completion | Finishing sequences |

### Spatial Transition Patterns

**A. The Zoom Through**
```
Previous section: scale 1.0 → 0.9, opacity 1 → 0
Camera: moves "forward" through the section
Next section: scale 1.1 → 1.0, opacity 0 → 1
```

**B. The Room Change**
```
Atmosphere: crossfade over 200px scroll
Content: fade out → gap → fade in
Feel: walking into a new room
```

**C. The Pull Focus**
```
Previous section: blur 0 → 6px
Current section: sharp, centered
Next section: blur 6px → 0 as approached
```

---

## PART VII: HOVER INTERACTION LANGUAGE

### Hover Philosophy

Hover states should **acknowledge**, not **celebrate**.

The user's cursor is not a party — it's a conversation.

### Hover Intensity Levels

| Level | Behavior | Use Case |
|-------|----------|----------|
| **Subtle** | Opacity shift, color tint | Text links, tags |
| **Gentle** | Small lift (y: -2px), glow | Cards, list items |
| **Confident** | Medium lift (y: -4px), border highlight | Interactive cards |
| **Prominent** | Scale (1.02), shadow expansion | CTAs, key actions |

### What Hovers Should NOT Do

| Anti-Pattern | Why It's Wrong | Alternative |
|--------------|----------------|-------------|
| Scale 1.05+ | Feels toy-like, unprofessional | Max 1.02-1.03 |
| Bounce/elastic | Playful, wrong brand | Smooth ease-out |
| Color explosion | Overwhelming, distracting | Subtle tint shift |
| Complex transforms | Distracting, slow | Single property change |
| Everything hovers the same | No hierarchy, no meaning | Vary by importance |

### Hover Specifications by Element

| Element | Hover Transform | Duration | Easing |
|---------|-----------------|----------|--------|
| **Text link** | Color shift, underline reveal | 0.2s | Elegant |
| **Navigation item** | Opacity 0.7 → 1, x: +4px | 0.25s | Snappy |
| **Card** | y: -4px, border-color shift | 0.3s | Smooth |
| **Button (secondary)** | Background opacity increase | 0.2s | Elegant |
| **Button (primary)** | y: -2px, shadow expand | 0.25s | Smooth |
| **Image** | Subtle scale 1.02, brightness +5% | 0.4s | Cinematic |
| **Icon** | Color shift only | 0.15s | Snappy |

### Hover Glow Philosophy

Glow on hover should be:
- **Subtle:** 0.1-0.15 opacity max
- **Soft:** 20-40px blur radius
- **Color-appropriate:** Section's accent color
- **Not everywhere:** Reserved for interactive elements

```css
/* Good hover glow */
.card:hover {
  box-shadow: 0 20px 40px -12px rgba(0, 198, 255, 0.12);
}

/* Bad hover glow */
.card:hover {
  box-shadow: 0 0 60px rgba(0, 198, 255, 0.5); /* Too intense */
}
```

### Cursor Interaction Effects

| Effect | Implementation | Feel |
|--------|----------------|------|
| **Spotlight** | Subtle radial gradient follows cursor | Intimate, focused |
| **Magnetic** | Elements subtly pull toward cursor | Playful, responsive |
| **Reactive parallax** | Background layers shift with cursor | Spatial, immersive |

Use sparingly — one cursor effect max, typically only in Hero.

---

## PART VIII: ENTRANCE/EXIT BEHAVIOR

### Entrance Philosophy

Elements should enter like actors walking on stage — with intention and presence, not frantically.

### Entrance Types

| Type | Properties | Feel | Use Case |
|------|------------|------|----------|
| **Fade Up** | opacity, y | Rising into view | Default for content |
| **Mask Reveal** | clipPath | Cinematic unveiling | Headlines, key visuals |
| **Scale In** | opacity, scale | Growing into focus | Images, cards |
| **Slide In** | opacity, x | Arriving from direction | Sidebars, panels |
| **Draw In** | strokeDashoffset | Being drawn/written | Lines, icons |
| **Blur In** | opacity, filter blur | Focus acquisition | Atmospheric elements |

### Entrance Specifications

**Fade Up (Default):**
```javascript
{
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: EASE_SMOOTH }
}
```

**Mask Reveal (Headlines):**
```javascript
{
  initial: { clipPath: 'inset(0 100% 0 0)' },
  animate: { clipPath: 'inset(0 0% 0 0)' },
  transition: { duration: 1.2, ease: EASE_CINEMATIC }
}
```

**Scale In (Key Visuals):**
```javascript
{
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.8, ease: EASE_CINEMATIC }
}
```

**Blur In (Atmosphere):**
```javascript
{
  initial: { opacity: 0, filter: 'blur(10px)' },
  animate: { opacity: 1, filter: 'blur(0px)' },
  transition: { duration: 1.0, ease: EASE_SMOOTH }
}
```

### Exit Behavior

Exits are often overlooked but critical for continuity.

| Scroll Direction | Exit Behavior |
|------------------|---------------|
| **Scrolling down** | Content fades + scales down (0.98), slight blur |
| **Scrolling up** | Content fades + scales up (1.02), recedes upward |

### Exit Specifications

**Standard Exit (Scrolling Down):**
```javascript
{
  exit: { 
    opacity: 0, 
    scale: 0.97, 
    filter: 'blur(4px)',
    y: -20 
  },
  transition: { duration: 0.5, ease: EASE_SMOOTH }
}
```

### Entrance-Exit Symmetry

| Principle | Description |
|-----------|-------------|
| **Directional consistency** | If it enters from bottom, it exits to top |
| **Speed balance** | Exit speed ≈ entrance speed (or slightly faster) |
| **Property continuity** | Use same properties for entrance and exit |

---

## PART IX: AMBIENT MOTION STRATEGY

### Ambient Motion Philosophy

Ambient motion makes the site feel **alive** without demanding attention.

It's the heartbeat of the environment — present but not intrusive.

### Ambient Motion Types

| Type | Behavior | Speed | Use Case |
|------|----------|-------|----------|
| **Drift** | Slow positional movement | 8-15s cycle | Background orbs |
| **Pulse** | Slow opacity/scale oscillation | 4-8s cycle | Glow effects |
| **Flow** | Continuous directional movement | 15-30s cycle | Gradient shifts |
| **Breathe** | Scale expansion/contraction | 6-10s cycle | Hero backgrounds |
| **Shimmer** | Subtle highlight sweep | 3-5s cycle | Premium accents |

### Ambient Motion Specifications

**Floating Drift:**
```css
@keyframes drift {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(10px, -15px); }
  50% { transform: translate(-5px, 10px); }
  75% { transform: translate(15px, 5px); }
}
.ambient-orb {
  animation: drift 12s ease-in-out infinite;
}
```

**Glow Pulse:**
```css
@keyframes glow-pulse {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.05); }
}
.ambient-glow {
  animation: glow-pulse 6s ease-in-out infinite;
}
```

**Gradient Flow:**
```css
@keyframes gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.flowing-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 20s ease-in-out infinite;
}
```

### Ambient Motion Rules

| Rule | Description |
|------|-------------|
| **Never stop** | Ambient motion is always present (unless reduced motion) |
| **Never compete** | Ambient motion stops or dims when content is animating |
| **Never distract** | Ambient motion in peripheral vision, not focus area |
| **Always subtle** | Max 20px movement, max 0.2 opacity change |
| **Always slow** | Minimum 4s cycle, typically 8-15s |

### Section-Specific Ambient

| Section | Ambient Treatment |
|---------|-------------------|
| Hero | Slow-drifting gradient orbs, subtle particle field |
| About | Warm glow pulse, very minimal |
| Skills | Constellation twinkle, node connections pulse |
| Experience | Timeline glow drift along horizontal axis |
| Projects | Gallery ambient reduced, content focus |
| Repos | Terminal cursor blink, minimal else |
| Writing | Subtle paper texture shift |
| Personal | Warmest glow, gentle pulse |
| Contact | Dawn gradient shift, hopeful feeling |

### Idle State Amplification

When user stops scrolling for 3+ seconds:
- Ambient motion becomes 20% more visible
- Creates "the site is breathing" feeling
- Resets when scroll resumes

---

## PART X: NARRATIVE TRANSITION BEHAVIOR

### Transitions as Story Beats

Transitions between sections are not just movement — they're **chapter changes**.

### Narrative Transition Types

| Transition | Story Beat | Implementation |
|------------|------------|----------------|
| **The Reveal** | "Now I'll show you..." | Mask/curtain animation |
| **The Shift** | "Let's move to..." | Atmospheric color change |
| **The Deepen** | "Look closer..." | Zoom in, focus |
| **The Expand** | "There's more..." | Scale out, reveal context |
| **The Warm** | "Now it's personal..." | Color temperature shift |
| **The Open** | "Your turn..." | Space opens up, invitation |

### Section Transition Specifications

**Hero → About (The Introduction):**
```
Duration: 200px scroll
Hero: scale 1 → 0.95, opacity 1 → 0.3, blur 0 → 6px
Gap: 100px breathing space
About quote: mask reveal from left
Atmosphere: cool → warm undertone
```

**About → Skills (The Proof):**
```
Duration: 150px scroll
About: fade out gently
Atmosphere: warm → technical cool
Skills constellation: dots appear scattered → form pattern
```

**Skills → Experience (The Journey):**
```
Duration: 150px scroll
Constellation: compresses leftward
Timeline: extends from left edge
Atmosphere: cool → gradient that shifts per era
```

**Experience → Projects (The Evidence):**
```
Duration: 150px scroll
Timeline: fades into dots
Project frame: scales up from center
Atmosphere: becomes project-category-specific
```

**Projects → Repos (The Workshop):**
```
Duration: 150px scroll
Gallery: desaturates, fades
Terminal aesthetic: types in
Atmosphere: becomes minimal, functional
```

**Repos → Writing (The Voice):**
```
Duration: 150px scroll
Terminal: fades softly
Editorial layout: slides in from right
Atmosphere: warms, paper-like undertone
```

**Writing → Personal (The Human):**
```
Duration: 150px scroll
Editorial: softens, relaxes
Personal content: appears gently
Atmosphere: warmest, softest
```

**Personal → Contact (The Invitation):**
```
Duration: 150px scroll
Personal: fades gently
Contact: emerges centered
Atmosphere: dawn gradient — cool to warm, hopeful
```

### Transition Timing Structure

```
|-------- Previous Section --------|---- Transition Zone ----|-------- Next Section --------|
                                   |                         |
                              Content fade out          Content fade in
                                   |                         |
                         Atmosphere crossfade begins    Atmosphere crossfade ends
                                   |                         |
                              150-200px scroll distance
```

---

## PART XI: SECTION REVEAL PHILOSOPHY

### Reveal as Theatre

Each section is a **scene**. The reveal is the **curtain rise**.

### Reveal Hierarchy

When a section enters the viewport, elements appear in this order:

| Order | Element | Delay from Section Entry |
|-------|---------|-------------------------|
| 1 | Background atmosphere | 0ms (already transitioning) |
| 2 | Section label | 0ms |
| 3 | Primary headline | 100ms |
| 4 | Supporting text | 300ms |
| 5 | Primary content (first item) | 500ms |
| 6 | Secondary content (subsequent items) | 500ms + 80ms stagger |
| 7 | Ambient elements | 800ms |

### Reveal Patterns by Section

**Hero (The Arrival):**
```
0.0s — Background gradient settles
0.3s — Name mask reveals (1.5s duration)
2.0s — HOLD
2.3s — Subtitle fades in
2.8s — CTA buttons fade in
3.5s — Scroll indicator appears
```

**About (The Introduction):**
```
0.0s — Warm gradient established
0.1s — Section label fades in
0.3s — Pull quote mask reveals
1.0s — Bio text fades in (staggered paragraphs)
1.5s — Stats ticker begins movement
```

**Skills (The Architecture):**
```
0.0s — Dot grid appears
0.2s — Section label
0.4s — Headline
0.8s — Constellation dots scatter-to-form animation (1.2s)
2.0s — Connection lines draw in
2.5s — Hover interactions enabled
```

**Experience (The Journey):**
```
0.0s — Timeline track appears
0.2s — Section label
0.4s — First role card slides in
0.6s — Year watermark fades in
1.0s — Subsequent roles enabled for navigation
```

**Projects (The Gallery):**
```
0.0s — First project image scales to fill
0.3s — Project title overlays
0.5s — Info panel available
0.8s — Navigation dots appear
```

### Reveal Interaction with Scroll Speed

| Scroll Speed | Reveal Adaptation |
|--------------|-------------------|
| **Slow** | Full reveal sequence plays |
| **Medium** | Sequence plays at 1.5x speed |
| **Fast** | Instant appearance, no sequence |
| **Returning (scroll up)** | Simplified re-reveal |

### Once vs. Every Time

| Element Type | Reveal Behavior |
|--------------|-----------------|
| Headlines | Once only (don't re-animate on scroll back) |
| Cards | Once only |
| Ambient elements | Every time (subtle) |
| Background | Every time (transitions) |
| Navigation | Every time (contextual) |

---

## PART XII: MOTION RESTRAINT RULES

### The Case for Less

Restraint creates impact. If everything moves, nothing matters.

### Motion Budget System

Each section has a **motion budget**: points to spend on animations.

| Animation Type | Point Cost |
|----------------|------------|
| Major reveal (mask, scale) | 5 |
| Standard entrance (fade-up) | 2 |
| Stagger animation | 3 |
| Ambient loop | 1 |
| Hover state | 1 |
| Scroll-driven parallax | 2 |

**Budget per section:** 10 points max

Example budget for About section:
- Pull quote mask reveal: 5
- Bio text staggered fade: 2
- Stats ticker ambient: 1
- Card hover states: 1
- **Total: 9 points** ✓

### Motion Hierarchy Rules

| Rule | Description |
|------|-------------|
| **One hero animation per section** | Only one element gets dramatic treatment |
| **Supporting elements fade only** | Secondary content uses simple fades |
| **Ambient is invisible** | If you notice ambient motion, it's too much |
| **Hover is acknowledgment** | Not celebration |
| **Scroll-driven is subtle** | Parallax ratios max 0.5 |

### What NOT to Animate

| Element | Why Not |
|---------|---------|
| Body text (while reading) | Distracts from content |
| Navigation (once visible) | Should be stable |
| Forms and inputs | Functionality over flair |
| Dense information | Clarity over spectacle |
| Error states | Urgency, not playfulness |

### Motion Kill Switch

For accessibility and performance:

```javascript
const prefersReducedMotion = 
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // Disable: parallax, ambient motion, stagger delays
  // Keep: essential state changes, instant transitions
}
```

### Reduced Motion Fallbacks

| Full Motion | Reduced Motion |
|-------------|----------------|
| Mask reveal (1.2s) | Instant appear |
| Fade-up with y offset | Fade only (0.3s) |
| Staggered entrance | Simultaneous appear |
| Parallax layers | Static positioning |
| Ambient loops | Static or disabled |
| Hover transforms | Color change only |

---

## PART XIII: PERFORMANCE-SAFE CINEMATIC ANIMATION GUIDELINES

### Performance Philosophy

Cinematic quality means **smooth execution**, not complex execution.

A stuttering complex animation is worse than a simple smooth one.

### GPU-Accelerated Properties Only

**Safe to animate (GPU-accelerated):**
- `transform` (translate, scale, rotate)
- `opacity`
- `filter` (with caution)
- `clip-path` (with caution)

**Avoid animating:**
- `width`, `height`
- `top`, `left`, `right`, `bottom`
- `margin`, `padding`
- `border-width`
- `font-size`
- `box-shadow` (expensive)

### Animation Triggers

| Trigger | Performance Impact | Use |
|---------|-------------------|-----|
| `IntersectionObserver` | Low | Section entrances |
| Scroll event | Medium | Limit to throttled |
| `useScroll` (Framer Motion) | Optimized | Parallax |
| `requestAnimationFrame` | Optimal | Custom animations |
| CSS animations | Very low | Ambient, hover |

### Compositor-Friendly Patterns

```css
/* Good: Compositor-only properties */
.card {
  transform: translateY(0);
  opacity: 1;
  will-change: transform, opacity;
}
.card:hover {
  transform: translateY(-4px);
}

/* Bad: Triggers layout */
.card:hover {
  margin-top: -4px; /* Causes reflow */
}
```

### `will-change` Strategy

```css
/* Apply to elements that WILL animate */
.section-entering {
  will-change: transform, opacity;
}

/* Remove after animation completes */
.section-visible {
  will-change: auto;
}
```

### Layer Management

| Layer Type | z-index Range | GPU Acceleration |
|------------|---------------|------------------|
| Deep background | 0-10 | Yes (single layer) |
| Atmosphere | 10-20 | Yes |
| Content | 20-50 | Selective |
| Overlays | 50-100 | Yes |
| Modal | 100+ | Yes |

### Performance Thresholds

| Metric | Target | Action if Exceeded |
|--------|--------|-------------------|
| FPS | 60 | Reduce parallax layers |
| Frame budget | 16ms | Simplify animations |
| Simultaneous animations | 5 | Queue or simplify |
| Scroll listeners | 2 | Consolidate |

### Adaptive Performance

```javascript
// Detect low-end devices
const isLowEndDevice = 
  navigator.hardwareConcurrency <= 4 ||
  navigator.deviceMemory <= 4;

if (isLowEndDevice) {
  // Reduce: parallax layers from 3 to 1
  // Disable: ambient animations
  // Simplify: entrance animations
}
```

### Mobile-Specific Optimizations

| Desktop | Mobile |
|---------|--------|
| 3 parallax layers | 1 parallax layer or none |
| Full ambient motion | Reduced ambient |
| Complex transitions | Simple fades |
| Cursor effects | Disabled |
| Blur effects | Minimal or disabled |

### Testing Checklist

- [ ] 60fps maintained during scroll
- [ ] No jank during section transitions
- [ ] Reduced motion preference respected
- [ ] Mobile performance acceptable
- [ ] Battery impact reasonable
- [ ] Memory usage stable over time

---

## IMPLEMENTATION QUICK REFERENCE

### Framer Motion Variants

```typescript
// animations.ts

export const EASE_CINEMATIC = [0.16, 1, 0.3, 1];
export const EASE_SMOOTH = [0.4, 0, 0.2, 1];
export const EASE_ELEGANT = [0.25, 0.46, 0.45, 0.94];

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: EASE_SMOOTH }
  }
};

export const maskReveal: Variants = {
  hidden: { clipPath: 'inset(0 100% 0 0)' },
  visible: { 
    clipPath: 'inset(0 0% 0 0)',
    transition: { duration: 1.2, ease: EASE_CINEMATIC }
  }
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2
    }
  }
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.8, ease: EASE_CINEMATIC }
  }
};
```

### CSS Animation Utilities

```css
/* globals.css */

@keyframes ambient-drift {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(10px, -10px) rotate(1deg); }
  66% { transform: translate(-5px, 5px) rotate(-1deg); }
}

@keyframes ambient-pulse {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.45; transform: scale(1.03); }
}

.animate-drift {
  animation: ambient-drift 12s ease-in-out infinite;
}

.animate-pulse-slow {
  animation: ambient-pulse 6s ease-in-out infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-drift,
  .animate-pulse-slow {
    animation: none;
  }
}
```

---

## FINAL MOTION MANIFESTO

> **Motion in this portfolio is not decoration — it's direction.**
> 
> Every animation guides, orients, or acknowledges.
> Nothing moves without purpose.
> Speed communicates importance.
> Stillness is as intentional as movement.
> 
> The visitor should feel the motion, not notice it.
> When they leave, they should remember how it *felt* to move through the site —
> not the animations themselves.
>
> **Premium motion is invisible motion that leaves an impression.**

---

*This document should be referenced alongside `CREATIVE_DIRECTION.md` and `NAVIGATION_PHILOSOPHY.md` to maintain motion consistency throughout implementation.*

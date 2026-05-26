# DESIGN.md — Mahesh Portfolio
> Single source of truth for all design decisions. Reference this before touching any component.

---

## 1. Project Identity

**Owner:** Mahesh (CS Engineering student @ VNRVJIET, Hyderabad | Developer @ Orbimesh | Researcher)
**Audience:** Technical recruiters, hiring managers at AI/ML/SWE roles
**Goal:** Communicate depth — not just "I build things" but "I build *specific, hard, real-world things* with architectural thinking"
**Tone:** Quietly confident. Minimal noise. Maximum signal.
**One-sentence positioning:** *A builder who ships AI systems, publishes research, and reads geopolitics between commits.*

---

## 2. Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router) | Static export, SEO, Mahesh already knows it |
| Language | TypeScript (strict mode) | Type safety on all data |
| Styling | Tailwind CSS v4 | Utility-first, co-located styles |
| Animation | `motion/react` (tree-shaken) | React-native, smallest footprint when tree-shaken |
| Fonts | Geist Sans + Geist Mono | Already in Next.js, zero extra load |
| Deployment | Vercel Free (static export) | `output: 'export'` in next.config.ts |
| Contact | Formspree (free tier) | No backend needed |
| Images | WebP in /public, `unoptimized: true` | Required for static export |

**next.config.ts must include:**
```ts
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
}
```

---

## 3. Color System

All colors as CSS variables in `globals.css`.

```css
:root {
  /* Backgrounds */
  --bg-primary:    #0C0C10;   /* Main page background — near-black, warm undertone */
  --bg-secondary:  #111116;   /* Cards, elevated surfaces */
  --bg-tertiary:   #16161D;   /* Hover states on cards */
  --bg-overlay:    #0C0C10F5; /* Terminal overlay — near-opaque */

  /* Text */
  --text-primary:  #E8E8E2;   /* Main body text — warm off-white */
  --text-secondary:#8A8A96;   /* Muted labels, metadata, dates */
  --text-tertiary: #4A4A58;   /* Placeholders, very dim */
  --text-inverted: #0C0C10;   /* Text on accent backgrounds */

  /* Accent — Electric Indigo */
  --accent:        #7C6AF7;   /* Primary interactive accent */
  --accent-dim:    #7C6AF720; /* Accent at 12% — card borders on hover, glows */
  --accent-glow:   #7C6AF740; /* Accent at 25% — box shadows */

  /* Borders */
  --border:        rgba(255, 255, 255, 0.07); /* Default subtle border */
  --border-accent: rgba(124, 106, 247, 0.3);  /* Accent-tinted border (hover) */

  /* Terminal Green — only used inside terminal component */
  --terminal-green:#4AF89A;
  --terminal-dim:  #4AF89A80;

  /* Semantic */
  --success:       #4AF89A;
  --warning:       #F7C94A;
  --error:         #F76A6A;
}
```

**Usage rules:**
- Never use raw hex values in components. Always reference CSS variables.
- `--accent` is reserved for interactive elements, links, and the terminal cursor. Do not use it decoratively.
- The terminal component is the **only** place `--terminal-green` appears.

---

## 4. Typography

### Font Stack
```css
--font-sans: 'Geist', 'Geist Fallback', sans-serif;
--font-mono: 'Geist Mono', 'Geist Mono Fallback', monospace;
```

### Type Scale
```
Display:   clamp(3rem, 8vw, 6rem)    / weight 600 / tracking -0.03em / Geist Sans
H1:        clamp(2rem, 5vw, 3.5rem)  / weight 600 / tracking -0.02em / Geist Sans
H2:        clamp(1.5rem, 3vw, 2rem)  / weight 500 / tracking -0.01em / Geist Sans
H3:        1.125rem                  / weight 500 / tracking 0       / Geist Sans
Body:      1rem (16px)               / weight 400 / line-height 1.7  / Geist Sans
Small:     0.875rem                  / weight 400 / line-height 1.6  / Geist Sans
Mono:      0.8125rem                 / weight 400 / line-height 1.6  / Geist Mono
Label:     0.6875rem                 / weight 500 / tracking 0.12em  / Geist Mono / UPPERCASE
```

### Typography Rules
- **Section labels** (`// section.name`) are always Geist Mono, `--text-tertiary`, uppercase, 0.6875rem, tracked out wide.
- **Section numbers** (`01`, `02`) are Geist Mono, `--accent`, 0.75rem.
- **Headings never exceed** `--text-primary` in color — no white-on-black contrast blowout.
- **Links** use `--accent`. Underline only on hover. No visited state styling.

---

## 5. Spacing System

Uses Tailwind's default 4px base unit. Key spacers:
```
Section padding (Y): py-24 md:py-32 (96px / 128px)
Section padding (X): px-6 md:px-12 lg:px-24 (container via max-w-5xl mx-auto)
Card padding:        p-6 (24px)
Card gap:            gap-4 md:gap-6
Nav height:          h-16 (64px)
Max content width:   max-w-5xl (896px) — intentionally not full-width
```

---

## 6. Component Specifications

### 6.1 Navigation (`Nav.tsx`)

**Layout:** Fixed top, full-width, `h-16`. Backdrop blur.

```
[mahesh.]                    [01 about][02 projects][03 research][resume ↗]
```

**Behavior:**
- On scroll > 80px: `border-bottom: 1px solid var(--border)` fades in
- Active section highlight: the nav link for the current section gets `--accent` color
- On mobile (< 768px): hamburger → full-screen overlay menu
- Logo `mahesh.` is Geist Mono, `--text-primary`

**CSS:**
```css
nav {
  background: rgba(12, 12, 16, 0.8);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
```

---

### 6.2 Terminal Intro (`Terminal.tsx`)

**This is the single most important component. Get it right.**

**Layout:** Fixed, full-viewport overlay (`z-50`). Background: `--bg-overlay`. Centered column, left-aligned text.

**Font:** Geist Mono throughout. Green text: `--terminal-green`.

**Animation sequence** (vanilla JS intervals, zero Motion dependency):

```
Phase 1 — Boot (0ms):
  "mahesh-portfolio [v2.0.0] — loading..."
  [100ms pause]

Phase 2 — Prompt appears:
  "mahesh@dev:~$ " [cursor blinks]
  [300ms pause, then type:]
  "whoami"
  [400ms pause, output:]
  "> engineering student. startup builder. researcher."

Phase 3 — Next command:
  "mahesh@dev:~$ " [type:] "ls ./projects"
  [300ms pause, output:]
  "> daksha/    sdme/    jansamadhan/    orbimesh/"

Phase 4 — Launch:
  "mahesh@dev:~$ " [type:] "./launch_portfolio.sh"
  [200ms pause, output:]
  "> Initializing  ████████████████████  100%"
  [300ms pause:]
  "> Done. Welcome."

Phase 5 — Exit (total ~4.5s):
  Entire terminal div: opacity 1→0, translateY 0→-20px (Motion)
  Duration: 600ms, ease: "easeInOut"
  Then: unmount, reveal hero beneath
```

**Typing speed:** 45ms per character for commands, instant for output lines.

**Cursor:** `█` block cursor, blinks at 530ms interval while idle.

**Skip button:**
```
Position: fixed, bottom-6, right-6
Style:     font-mono, text-xs, text-tertiary
Text:      "[esc] skip"
Border:    1px solid var(--border)
Padding:   px-3 py-1.5
Hover:     border-color → --border-accent, text → --text-secondary
```

**Session behavior:**
```ts
// On mount:
if (sessionStorage.getItem('intro_seen')) { skip immediately }
// On completion/skip:
sessionStorage.setItem('intro_seen', 'true')
```

---

### 6.3 Hero (`Hero.tsx`)

**Layout:** Full viewport height (`min-h-screen`), flex column, centered vertically. Content aligned left.

**Structure:**
```
[section label]    // 01.init
[pre-heading]      Hello, I'm
[name]             Mahesh [Last Name]           ← Display size, weight 600
[rotating title]   [ Builder | Researcher | Competitive Programmer | Geopolitics Nerd ]
[description]      One-liner bio (see copy section)
[CTAs]             [View Projects →]  [Read Research →]
[scroll hint]      ↓ scroll  (fades out after 3s)
```

**Rotating title animation:**
- Uses Motion `AnimatePresence` with `mode="wait"`
- Each word: `y: 20 → 0`, `opacity: 0 → 1` (enter), `y: 0 → -20`, `opacity: 1 → 0` (exit)
- Duration: 0.3s. Cycle interval: 2200ms.
- The rotating text is wrapped in accent color (`--accent`), same font size as H2.

**Background:**
```css
/* Subtle gradient blob — CSS only, no JS */
.hero-blob {
  position: absolute;
  top: -10%;
  right: -5%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle at center, #7C6AF720 0%, transparent 70%);
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}
```

**CTAs:**
```
Primary CTA:  bg-accent, text-inverted, px-6 py-3, rounded-sm, font-medium
              hover: opacity-90, translateY(-1px)
Secondary CTA: border border-border, text-primary, px-6 py-3, rounded-sm
              hover: border-border-accent, text-accent
```

---

### 6.4 About (`About.tsx`)

**Layout:** Two columns on desktop (60/40 split), stacked on mobile.

**Left column — Bio:**
```
[section label]  // 02.about
[H2]             Who I am.

[Body text — see copy section]

[Two tags below bio:]
  📍 Hyderabad, India   |   🎓 VNRVJIET, B.Tech CS
```

**Right column — Stats grid (2×2):**
```
┌─────────────────┬─────────────────┐
│  3+              │  2               │
│  Hackathons      │  Research Papers │
├─────────────────┼─────────────────┤
│  1               │  4+              │
│  Startup         │  Years Building  │
└─────────────────┴─────────────────┘
```
Each stat cell: `bg-secondary`, `border border-[--border]`, `p-6`.
Number: H1 size, `--accent`, Geist Mono.
Label: body, `--text-secondary`.

**Entrance animation:** Left column fades in from left (x: -30), right column from right (x: 30). Triggered on intersection.

---

### 6.5 Projects (`Projects.tsx`)

**Layout:** 2-column grid on desktop, 1-column on mobile. Max 6 projects shown initially, "View all on GitHub" at bottom.

**Card anatomy:**
```
┌────────────────────────────────────────┐
│ [tag: featured]              [year]    │
│                                        │
│ Project Title                          │
│ One-line description max 80 chars      │
│                                        │
│ [tag][tag][tag]          [↗] [GitHub]  │
└────────────────────────────────────────┘
```

**Card styles:**
```css
.project-card {
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 2px;           /* Almost sharp — not pill-shaped */
  padding: 24px;
  transition: border-color 200ms ease, background 200ms ease, transform 200ms ease;
}
.project-card:hover {
  border-color: var(--border-accent);
  background: var(--bg-tertiary);
  transform: translateY(-3px);
  box-shadow: 0 8px 32px var(--accent-glow);
}
```

**Tech tags:**
```css
.tag {
  font-family: var(--font-mono);
  font-size: 0.6875rem;
  padding: 2px 8px;
  background: rgba(124, 106, 247, 0.1);
  border: 1px solid rgba(124, 106, 247, 0.2);
  border-radius: 2px;
  color: var(--accent);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
```

**Featured project** (`daksha`): spans full width. Has an extra "// featured" label top-right in `--text-tertiary`.

**Stagger entrance:** Cards animate in with `staggerChildren: 0.08s`, `y: 24 → 0`, `opacity: 0 → 1`.

---

### 6.6 Research (`Research.tsx`)

**This section differentiates Mahesh from 99% of candidates. Give it visual weight.**

**Layout:** Vertical stack (not grid). Each paper is a wide horizontal card.

**Paper card anatomy:**
```
┌──────────────────────────────────────────────────────────────────┐
│ [SCOPUS ACCEPTED]                                    [2025]       │
│                                                                   │
│ SDME: Software-Defined Mission Extension for Legacy Satellites    │
│ Wildfire Detection via Dormant-Trigger Onboard Processing         │
│                                                                   │
│ Abstract in 2 lines. Keep under 160 chars. No jargon dumps.      │
│                                                                   │
│ [Onboard AI][Satellite Systems][CCSDS]    [Read Abstract →]       │
└──────────────────────────────────────────────────────────────────┘
```

**Status badge:**
```
SCOPUS ACCEPTED → green (#4AF89A), bg: rgba(74, 248, 154, 0.1), border: rgba(74, 248, 154, 0.25)
UNDER REVIEW    → yellow (#F7C94A), bg: rgba(247, 201, 74, 0.1), border: rgba(247, 201, 74, 0.25)
IN PROGRESS     → --text-tertiary, bg: var(--bg-secondary)
```

**Left accent line:**
```css
.research-card {
  border-left: 2px solid var(--accent);
  padding-left: 24px;
}
```

---

### 6.7 Experience (`Experience.tsx`)

**Layout:** Timeline. Vertical line on the left with dot markers.

```
│
●── Orbimesh                      Feb 2025 – Present
│   Developer · Multi-Agent AI Orchestration
│   - Built documentation architecture (Diataxis-influenced)
│   - Worked on FastAPI + LangGraph + pgvector stack
│
●── VNRVJIET Research Lab         Aug 2024 – Present
│   Research Assistant · under Dr. G. Nagaraju
│   - SDME satellite wildfire detection system
│   - U-Net urban flood forecasting model
```

**Timeline line:** `2px solid var(--border)`, left-positioned.
**Dot:** `8px × 8px`, `bg-accent`, `border: 2px solid var(--bg-primary)`.
**Date:** Geist Mono, `--text-tertiary`, text-sm, right-aligned on desktop.

---

### 6.8 Skills (`Skills.tsx`)

**Layout:** 4 grouped columns on desktop, 2 on tablet, 1 on mobile.

**Group structure:**
```
Languages         Frameworks & Tools    AI / ML            Research
──────────         ──────────────────    ──────             ────────
Python            FastAPI               EBM / XAI          CCSDS Telemetry
C++               Next.js 15            LangGraph           Remote Sensing
TypeScript        LangChain             RAG Pipelines       HEC-RAS 2D
SQL               PostgreSQL            pgvector            ISPRS Datasets
                  Docker                U-Net / CNN
```

**Skill item style:**
- Plain text, `--text-secondary`, `font-mono`, `text-sm`
- Hover: `--text-primary` (simple color transition)
- No progress bars. No star ratings. No percentage circles. Those are UX antipatterns for technical skills — they're not verifiable and look amateurish.

**Group label:** `--text-tertiary`, uppercase, tracked-wide, `font-mono`, `text-xs`. With a thin `1px solid var(--border)` underline.

---

### 6.9 Contact (`Contact.tsx`)

**Layout:** Full-width section, centered content, generous vertical padding.

**Structure:**
```
// 07.contact

Let's build something.

Open to SWE internships, research collaborations, and interesting problems.
Currently in Hyderabad · Available for remote work.

[mahesh@example.com]  [LinkedIn ↗]  [GitHub ↗]  [Download Resume ↓]

Built with Next.js · Deployed on Vercel · © 2025 Mahesh
```

**Form:** Formspree endpoint. Fields: Name, Email, Message. Submit button uses accent style.
**Or:** Skip form entirely, just show email as a `mailto:` link (cleaner, zero spam risk).
**Decision:** Include a minimal form + mailto as fallback.

**Social links style:**
```css
.social-link {
  font-family: var(--font-mono);
  font-size: 0.875rem;
  color: var(--text-secondary);
  border: 1px solid var(--border);
  padding: 8px 16px;
  border-radius: 2px;
  transition: all 150ms ease;
}
.social-link:hover {
  color: var(--accent);
  border-color: var(--border-accent);
}
```

---

## 7. Animation Rules

### Global principles
1. **CSS first.** If an animation can be `transition:` or `@keyframes`, never use Motion for it.
2. **Entrance only.** Elements animate in once, on intersection. They do not animate out (except terminal overlay and page transitions).
3. **No layout animations.** `layout` prop in Motion is expensive. Never use it.
4. **Respect `prefers-reduced-motion`.**

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

### Motion variants (shared, put in `lib/variants.ts`)
```ts
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.4 } }
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}

export const slideLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
}

export const slideRight = {
  hidden: { opacity: 0, x: 30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } }
}
```

### Scroll progress bar
```css
/* Native CSS scroll progress — no JS needed */
@property --scroll {
  syntax: '<percentage>';
  inherits: false;
  initial-value: 0%;
}

.scroll-progress {
  position: fixed;
  top: 0; left: 0;
  height: 2px;
  width: var(--scroll);
  background: var(--accent);
  animation: scroll-track linear;
  animation-timeline: scroll();
  z-index: 100;
}
```

---

## 8. Copy / Content

### Hero
- **Pre-heading:** `Hello, I'm`
- **Name:** `Mahesh Chandra Mouli Gunishetty` (or preferred short form)
- **Rotating words:** `Builder` → `Researcher` → `Competitive Programmer` → `Geopolitics Nerd`
- **Description:** *"I build AI systems that work in the real world — from insurance underwriting to satellite wildfire detection. Engineering student at VNRVJIET. Developer at Orbimesh. Occasionally right about elections."*

### About
> I'm a CS student at VNRVJIET, Hyderabad, who builds things at the intersection of AI and real-world constraints. At Orbimesh, I work on multi-agent orchestration systems. In the research lab, I'm teaching satellites to detect wildfires and building neural surrogates for flood prediction.
>
> Between commits, I follow geopolitics obsessively — election cycles, shifting alliances, the kind of slow-moving events that reshape the world faster than people expect. It's the same systems-thinking muscle, different domain.

### Projects data structure (`data/projects.ts`)
```ts
export type Project = {
  id: string
  title: string
  description: string       // max 120 chars
  longDescription?: string
  tags: string[]
  year: string
  links: {
    github?: string
    demo?: string
    paper?: string
  }
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'daksha',
    title: 'Daksha — AI Underwriting Platform',
    description: 'EBM-based explainable insurance underwriting with HITL routing, IRDAI compliance via RAG, and counterfactual rejection analysis.',
    tags: ['LangGraph', 'FastAPI', 'EBM', 'RAG', 'PostgreSQL'],
    year: '2025',
    links: { github: '#' },
    featured: true,
  },
  {
    id: 'sdme',
    title: 'SDME — Satellite Wildfire Detection',
    description: 'Onboard wildfire detection for legacy satellites using a dormant-trigger paradigm with INT8 CNN and CCSDS space packet encoding.',
    tags: ['Python', 'CNN', 'CCSDS', 'Remote Sensing'],
    year: '2024',
    links: { github: '#', paper: '#' },
  },
  {
    id: 'jansamadhan',
    title: 'JanSamadhan — Civic Grievance PWA',
    description: 'Multilingual civic complaint platform for Delhi Government with a 3-layer NLP classification pipeline and free-tier hosting.',
    tags: ['React', 'Node.js', 'Supabase', 'NLP', 'PWA'],
    year: '2024',
    links: { github: '#' },
  },
]
```

---

## 9. File Structure

```
mahesh-portfolio/
├── app/
│   ├── layout.tsx              # Root layout, fonts, metadata, scroll-progress
│   ├── page.tsx                # Assembles all sections in order
│   └── globals.css             # CSS variables, base reset, scroll-progress
├── components/
│   ├── nav/
│   │   └── Nav.tsx
│   ├── sections/
│   │   ├── Terminal.tsx         # Intro animation (critical component)
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Research.tsx
│   │   ├── Experience.tsx
│   │   ├── Skills.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── SectionLabel.tsx     # Reusable "// 01.name" label
│       ├── Tag.tsx              # Reusable tech tag
│       └── AnimateOnScroll.tsx  # Intersection observer + Motion wrapper
├── data/
│   ├── projects.ts
│   ├── research.ts
│   ├── experience.ts
│   └── skills.ts
├── lib/
│   └── variants.ts              # Shared Motion animation variants
├── public/
│   ├── resume.pdf               # Keep under 500KB
│   └── og-image.png             # 1200x630, for social sharing
└── next.config.ts
```

---

## 10. SEO & Meta

In `app/layout.tsx`:

```ts
export const metadata: Metadata = {
  title: 'Mahesh | Builder & Researcher',
  description: 'CS Engineering student at VNRVJIET. Developer at Orbimesh. Building AI systems, publishing research, and following geopolitics.',
  openGraph: {
    title: 'Mahesh | Builder & Researcher',
    description: 'AI systems builder. Researcher. Competitive programmer.',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
}
```

---

## 11. Performance Budget

| Asset | Target | Hard Limit |
|---|---|---|
| Total JS (gzipped) | < 150KB | 200KB |
| Total CSS (gzipped) | < 20KB | 35KB |
| Largest image | < 100KB | 200KB |
| Fonts | 0KB extra (Geist bundled) | — |
| First Contentful Paint | < 1.2s | 2s |
| LCP | < 2.0s | 2.5s |

**Enforced by:**
- `output: 'export'` → no server round-trips
- No Three.js, no heavy canvas
- Motion tree-shaken — import `{ motion }` from `'motion/react'`, never from `'framer-motion'`
- Images: WebP, sized correctly, `unoptimized: true` for static export

---

## 12. Browser & Device Support

- **Browsers:** Chrome 100+, Firefox 100+, Safari 15.4+ (for CSS scroll-timeline fallback needed)
- **Mobile:** Full support, mobile-first Tailwind breakpoints
- **Scroll timeline CSS:** Add `@supports` fallback for Safari < 15.4 (hide the progress bar, not critical)
- **Reduced motion:** Full support (see §7)

---

## 13. Decisions Log

| Decision | Chosen | Rejected | Reason |
|---|---|---|---|
| Framework | Next.js 15 static export | Astro, plain React | Familiarity + Vercel integration |
| Animation | Motion (Framer) | GSAP, Three.js | Smaller tree-shaken bundle, React-native |
| Contact | Formspree | Supabase edge fn | Zero backend, no cold starts |
| Color scheme | Dark indigo | Green terminal, blue | More distinctive, less clichéd |
| Fonts | Geist Sans + Mono | Space Grotesk, JetBrains Mono | Zero extra HTTP requests |
| Routing | Single page + anchors | Multi-page | Portfolios are scanned, not browsed |
| Skills display | Plain text grouped | Progress bars, stars | Stars are unverifiable, look amateurish |
| Terminal | Session-once, skippable | Always-on, mandatory | Respects returning visitors + impatient recruiters |

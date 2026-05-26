# CLAUDE CODE PROMPT — Mahesh Portfolio Build

Paste this entire prompt into Claude Code as your first message.
Delete this header line before pasting.

---

You are building a production-grade personal portfolio website for Mahesh, a CS engineering student at VNRVJIET Hyderabad, developer at Orbimesh (multi-agent AI startup), and ML researcher. The full design spec is in `DESIGN.md` in this repo. Read it completely before writing any code.

## Your role
Senior frontend engineer. You write clean, typed, well-structured code. You do not take shortcuts on types, you do not use `any`, and you do not skip accessibility attributes. Every decision you make should be traceable to the design spec.

## Constraints (non-negotiable)
1. `output: 'export'` in next.config.ts — this is a static site. No `getServerSideProps`, no API routes, no server actions.
2. `images: { unoptimized: true }` — required for static export.
3. No Three.js. No canvas-heavy libraries. No Lottie.
4. Import Motion from `'motion/react'` (not `'framer-motion'`). Use only what you need — tree-shaking matters.
5. All colors through CSS variables defined in globals.css. Never hardcode hex values in components.
6. TypeScript strict mode. All data shapes must have explicit types in `/data/*.ts`.
7. Tailwind CSS v4. No custom CSS files per component — use Tailwind utilities + globals.css for variables only.

## Build order

Work through this sequentially. Complete and verify each step before moving to the next.

### Step 1 — Project scaffold
```bash
npx create-next-app@latest mahesh-portfolio \
  --typescript \
  --tailwind \
  --app \
  --no-src-dir \
  --import-alias "@/*"
cd mahesh-portfolio
npm install motion
```

Then configure:
- `next.config.ts`: Add `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true`
- `app/globals.css`: Set up ALL CSS variables from DESIGN.md §3. Set up base reset. Add scroll progress bar via CSS animation-timeline. Add `prefers-reduced-motion` block.
- `tailwind.config.ts`: Extend theme to expose CSS variables as Tailwind tokens (e.g., `colors: { accent: 'var(--accent)' }`)
- `app/layout.tsx`: Import Geist + Geist Mono from `next/font/google`. Apply to `<html>`. Add full metadata from DESIGN.md §10. Add scroll progress `<div>`.

Do not create any section components yet. Verify the scaffold builds cleanly (`next build`) before proceeding.

---

### Step 2 — Data layer
Create all data files in `/data/`. These are the source of truth — no hardcoded content in components.

**`/data/projects.ts`**
Use the `Project` type from DESIGN.md §8. Include these projects:
- Daksha (featured: true)
- SDME
- JanSamadhan
- Add a placeholder for Orbimesh work (id: 'orbimesh', mark as featured: false)

**`/data/research.ts`**
```ts
export type ResearchPaper = {
  id: string
  title: string
  subtitle?: string
  abstract: string      // max 160 chars
  conference: string
  status: 'accepted' | 'under-review' | 'in-progress'
  year: string
  tags: string[]
  links: {
    paper?: string
    arxiv?: string
    github?: string
  }
}
```
Papers:
1. SDME — Scopus accepted, 2025, tags: ['Onboard AI', 'Satellite Systems', 'CCSDS', 'Wildfire Detection']
2. U-Net Flood Forecasting — status: 'in-progress' (targeting ICSCOPE 2026), tags: ['Deep Learning', 'U-Net', 'Urban Flooding', 'HEC-RAS']

**`/data/experience.ts`**
```ts
export type Experience = {
  id: string
  role: string
  company: string
  period: string
  description: string
  bullets: string[]
  tags: string[]
}
```
Entries:
1. Developer @ Orbimesh (Feb 2025 – Present)
2. Research Assistant @ VNRVJIET Research Lab under Dr. G. Nagaraju (Aug 2024 – Present)

**`/data/skills.ts`**
```ts
export type SkillGroup = {
  label: string
  items: string[]
}
```
Groups (from DESIGN.md §6.8): Languages, Frameworks & Tools, AI / ML, Research

---

### Step 3 — Shared UI primitives
Create `/components/ui/`:

**`SectionLabel.tsx`**
Props: `number: string`, `label: string`
Renders: `<span>01</span> // section.label` in Geist Mono.
- Number: `--accent` color, text-xs
- Label: `--text-tertiary` color, uppercase, tracked-wide, text-xs

**`Tag.tsx`**
Props: `children: string`, `variant?: 'default' | 'status'`, `status?: 'accepted' | 'under-review' | 'in-progress'`
- Default: accent-tinted background (from DESIGN.md §6.5 tag styles)
- Status variants: green/yellow/dim based on value (from DESIGN.md §6.6 status badges)

**`AnimateOnScroll.tsx`**
Props: `children`, `variant?: keyof typeof variants`, `delay?: number`, `className?: string`
Uses `useInView` from `motion/react` + `motion.div`. Triggers animation when 20% of element is visible. Uses variants from `/lib/variants.ts`.

**`/lib/variants.ts`**
Export all 5 variants from DESIGN.md §7: `fadeUp`, `fadeIn`, `staggerContainer`, `slideLeft`, `slideRight`.

---

### Step 4 — Navigation (`/components/nav/Nav.tsx`)

Implement exactly as DESIGN.md §6.1 specifies:
- Fixed top, h-16, backdrop blur, `z-40`
- Logo: `mahesh.` in Geist Mono
- Links: `[01 about][02 projects][03 research][resume ↗]`
- Resume link opens `/resume.pdf` in new tab
- On scroll > 80px: bottom border fades in — use `useEffect` + `addEventListener('scroll')`
- Active section tracking: use `IntersectionObserver` on each section's `id` to highlight the correct nav link
- Mobile: hamburger → full-screen dark overlay with links, animated with Motion `AnimatePresence`

---

### Step 5 — Terminal intro (`/components/sections/Terminal.tsx`)

This is the most complex component. Read DESIGN.md §6.2 completely before writing a single line.

**Implementation requirements:**
- `'use client'` directive
- Check `sessionStorage.getItem('intro_seen')` on mount — if truthy, skip entirely (set `visible: false` immediately)
- Full viewport fixed overlay, `z-50`, background `--bg-overlay`
- Centered container, `max-w-2xl`, left-aligned text
- All text in Geist Mono, `--terminal-green`
- Typing animation: vanilla `setInterval` at 45ms/char for commands, instant for output lines
- Cursor: `█` character in a `<span>` that toggles `opacity` via CSS `@keyframes blink` at 530ms
- Build a queue-based typing system: define the full script as an array of `{ type: 'command' | 'output' | 'pause', content: string, delay?: number }`, execute sequentially
- The script (exact text):
  ```
  [output] "mahesh-portfolio [v2.0.0] — loading..."
  [pause 400ms]
  [prompt + type command] "whoami"
  [pause 300ms]
  [output] "> engineering student. startup builder. researcher."
  [pause 500ms]
  [prompt + type command] "ls ./projects"
  [pause 300ms]
  [output] "> daksha/    sdme/    jansamadhan/    orbimesh/"
  [pause 500ms]
  [prompt + type command] "./launch_portfolio.sh"
  [pause 200ms]
  [output] "> Initializing  ████████████████████  100%"
  [pause 400ms]
  [output] "> Done. Welcome."
  [pause 600ms]
  [EXIT]
  ```
- On exit: set `sessionStorage.getItem('intro_seen', 'true')`, then Motion animate opacity 1→0 + y 0→-20, duration 600ms, then unmount
- Skip button: exactly as DESIGN.md §6.2 specifies — `[esc] skip`, fixed bottom-6 right-6, clicking it triggers the same exit sequence immediately
- Keyboard: `addEventListener('keydown', e => { if (e.key === 'Escape') triggerExit() })`

---

### Step 6 — Hero (`/components/sections/Hero.tsx`)

Implement per DESIGN.md §6.3:
- `min-h-screen`, flex column, justify-center, `id="hero"`
- Section label, pre-heading, name (display size), rotating title with AnimatePresence, description, two CTAs, scroll hint
- Rotating words: `['Builder', 'Researcher', 'Competitive Programmer', 'Geopolitics Nerd']`
- Scroll hint auto-fades after 3s using `useEffect` + `setTimeout`
- Background blob: pure CSS, positioned absolutely, pointer-events-none
- Use copy from DESIGN.md §8 exactly

---

### Step 7 — About (`/components/sections/About.tsx`)

Implement per DESIGN.md §6.4:
- `id="about"`, section padding
- Two-column layout (60/40), stacked on mobile
- Left: SectionLabel, H2, bio copy (from DESIGN.md §8), two location/edu tags
- Right: 2×2 stats grid with number + label. Numbers animate count-up from 0 on intersection (use a simple `useEffect` + interval, not a library)
- Entrance: left column uses `slideLeft` variant, right column uses `slideRight` variant, both triggered on scroll

---

### Step 8 — Projects (`/components/sections/Projects.tsx`)

Implement per DESIGN.md §6.5:
- `id="projects"`, section padding
- Import `projects` from `@/data/projects`
- Featured project renders full-width with "// featured" label
- Non-featured: 2-column grid
- Each card: title, description, tags (using Tag component), year, GitHub + demo links
- Hover: translateY(-3px), border-accent, accent-glow box-shadow — CSS transitions only
- Stagger entrance using `staggerContainer` + `fadeUp` variants

---

### Step 9 — Research (`/components/sections/Research.tsx`)

Implement per DESIGN.md §6.6:
- `id="research"`, section padding
- Import from `@/data/research`
- Each paper: left accent border, status badge (Tag component with status variant), title, abstract, tags, "Read Abstract →" link
- If `links.paper` is undefined, disable the link with `--text-tertiary` and `cursor: not-allowed`
- AnimateOnScroll on each card, staggered

---

### Step 10 — Experience (`/components/sections/Experience.tsx`)

Implement per DESIGN.md §6.7:
- `id="experience"`, section padding
- Import from `@/data/experience`
- Vertical timeline: left border line + dot markers
- Each entry: role, company, period (right-aligned on desktop), description, bullet points
- AnimateOnScroll, `fadeUp` per item

---

### Step 11 — Skills (`/components/sections/Skills.tsx`)

Implement per DESIGN.md §6.8:
- `id="skills"`, section padding
- Import from `@/data/skills`
- 4-column grid on desktop, 2 on tablet, 1 on mobile
- Each group: group label (underlined), then items as plain text with hover color transition
- **No progress bars. No star ratings. No percentages.**
- AnimateOnScroll on the whole grid, `fadeUp`

---

### Step 12 — Contact (`/components/sections/Contact.tsx`)

Implement per DESIGN.md §6.9:
- `id="contact"`, section padding, centered
- Heading: "Let's build something."
- Subtext: availability blurb
- Formspree form (use `https://formspree.io/f/YOUR_FORM_ID` as the action — leave as placeholder)
  - Fields: Name (text), Email (email), Message (textarea)
  - Submit button: accent style
  - On success: show inline success message (no page redirect)
  - Use `useState` for form state + `fetch` POST to Formspree endpoint
- Social links row: Email (mailto), LinkedIn, GitHub, Resume download
- Footer: "Built with Next.js · Deployed on Vercel · © 2025 Mahesh"

---

### Step 13 — Assemble (`app/page.tsx`)

```tsx
import Terminal from '@/components/sections/Terminal'
import Hero from '@/components/sections/Hero'
import About from '@/components/sections/About'
import Projects from '@/components/sections/Projects'
import Research from '@/components/sections/Research'
import Experience from '@/components/sections/Experience'
import Skills from '@/components/sections/Skills'
import Contact from '@/components/sections/Contact'
import Nav from '@/components/nav/Nav'

export default function Home() {
  return (
    <>
      <Terminal />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Research />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
```

---

### Step 14 — Final checks

Run through this checklist before declaring done:

**Build:**
- [ ] `npm run build` completes with zero errors
- [ ] `out/` directory is generated (static export)
- [ ] No TypeScript errors (`npx tsc --noEmit`)

**Design:**
- [ ] All CSS variable names match DESIGN.md §3 exactly
- [ ] No hardcoded hex values in any component
- [ ] Section labels use SectionLabel component consistently
- [ ] Tags use Tag component consistently
- [ ] Accent color appears only on interactive elements + terminal cursor

**Performance:**
- [ ] No Three.js in node_modules
- [ ] Motion imported from `motion/react` not `framer-motion`
- [ ] Images in /public are WebP

**Functionality:**
- [ ] Terminal plays on first visit, skips on return (sessionStorage check)
- [ ] Esc key skips terminal
- [ ] [esc] skip button visible and works
- [ ] Nav active section highlights correctly on scroll
- [ ] Mobile nav opens and closes correctly
- [ ] Resume PDF link works (placeholder /resume.pdf)
- [ ] Contact form shows success state

**Accessibility:**
- [ ] All images have `alt` attributes
- [ ] Buttons have accessible labels
- [ ] Nav links have `aria-label` where needed
- [ ] Focus states visible (don't suppress `outline` without a replacement)
- [ ] Color contrast: text on `--bg-primary` meets WCAG AA

---

## Notes for Claude Code

- **Ask before inventing.** If something is unspecified in DESIGN.md, ask rather than guess. Design consistency is the goal.
- **Placeholder content is fine.** GitHub links can be `#`, Formspree ID can be `YOUR_FORM_ID`. Mark with a `// TODO:` comment.
- **Mahesh's full name:** Use `Mahesh Chandra Mouli Gunishetty` or ask if there's a preferred display name.
- **No blog section.** It's not in the design. Don't add it.
- **No dark/light mode toggle.** Dark only. Don't add a toggle.
- **Resume PDF:** Place a placeholder in `/public/resume.pdf` — even an empty PDF — so the link doesn't 404 during dev.
- When you complete a step, say "Step N complete. [what was built]. Ready for Step N+1?" and wait.

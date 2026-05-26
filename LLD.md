# LLD — Mahesh Portfolio
**Version:** 1.0  
**Status:** Pre-implementation reference  
**Stack:** Next.js [latest, npx create-next-app@latest] (App Router, static export) · TypeScript strict · Tailwind CSS v4.2 · motion/react · Formspree · Vercel

---

## Table of Contents

1. [System Architecture](#1-system-architecture)
2. [Application Layer Structure](#2-application-layer-structure)
3. [Full Component Hierarchy](#3-full-component-hierarchy)
4. [Data Architecture](#4-data-architecture)
5. [Client-State Inventory](#5-client-state-inventory)
6. [Animation Pipeline](#6-animation-pipeline)
7. [Terminal Boot Sequence](#7-terminal-boot-sequence)
8. [Navigation and Active Section Tracking](#8-navigation-and-active-section-tracking)
9. [Resume Distribution Strategy](#9-resume-distribution-strategy)
10. [Appendix A — CSS Variable Reference](#appendix-a--css-variable-reference)
11. [Appendix B — Section ID and Order](#appendix-b--section-id-and-order)

---

## 1. System Architecture

The site is a fully static export — no server-side rendering, no API routes, no edge functions. The only runtime network call is the Formspree POST on contact form submission. All other assets are served from Vercel's CDN edge.

```mermaid
graph LR
    subgraph Browser["Browser"]
        SPA["Single-Page App\nNext.js Static Export"]
        SS["sessionStorage\nintro_seen flag"]
        IO["IntersectionObserver\nactive section tracking"]
    end

    subgraph Vercel["Vercel CDN — Edge Network"]
        HTML["index.html"]
        JS["/_next/static/chunks/"]
        CSS["/_next/static/css/"]
        PDF["/resume.pdf\nstatic asset"]
        OG["/og-image.png"]
    end

    subgraph External["External Services"]
        Formspree["Formspree API\nhttps://formspree.io/f/ID\nPOST — contact form"]
    end

    Browser -->|"HTTP GET"| Vercel
    HTML --> SPA
    JS --> SPA
    CSS --> SPA
    SPA --> SS
    SPA --> IO
    SPA -->|"fetch POST JSON"| Formspree
    SPA -->|"anchor href /resume.pdf"| PDF
```

**Constraints imposed by `output: 'export'`:**

| Constraint | Detail |
|---|---|
| No server runtime | No `getServerSideProps`, no API routes, no server actions |
| Image optimization off | `images: { unoptimized: true }` required |
| Trailing slashes | `trailingSlash: true` — generates `index.html` per route |
| Build-time data only | All content bundled from `/data/*.ts` at `next build` |

---

## 2. Application Layer Structure

`app/layout.tsx` is the root Server Component. It provides fonts, global metadata, and the scroll-progress bar. `app/page.tsx` is also a Server Component that imports and sequences all section and nav components. Client interactivity is pushed down to individual leaf components via `'use client'` directives.

```mermaid
flowchart TD
    Layout["app/layout.tsx\n[Server Component]\nGeist fonts · metadata · scroll-progress div\nhtml › body shell"]
    Page["app/page.tsx\n[Server Component]\nsequences all sections"]
    GlobalCSS["app/globals.css\nCSS variables · base reset\nscroll-progress @keyframes\nprefers-reduced-motion block"]
    ScrollBar["div.scroll-progress\nnative CSS animation-timeline: scroll()"]

    Layout --> Page
    Layout --> GlobalCSS
    Layout --> ScrollBar

    Page --> Terminal_c["Terminal.tsx\n[Client]"]
    Page --> Nav_c["Nav.tsx\n[Client]"]
    Page --> Main["main element"]
    Main --> Hero_c["Hero.tsx\n[Client]"]
    Main --> About_c["About.tsx\n[Client]"]
    Main --> Projects_c["Projects.tsx\n[Client]"]
    Main --> Research_c["Research.tsx\n[Client]"]
    Main --> Experience_c["Experience.tsx\n[Client]"]
    Main --> Skills_c["Skills.tsx\n[Client]"]
    Main --> Contact_c["Contact.tsx\n[Client]"]
```

**Server/Client boundary note:** `app/page.tsx` and `app/layout.tsx` contain no hooks and no browser APIs — they remain Server Components. Every section component touches `useEffect`, `useState`, or `useInView`, so each carries `'use client'`. This boundary keeps the HTML scaffold lean and lets Next.js deliver it before JS hydrates.

---

## 3. Full Component Hierarchy

Every component in the tree, its direct parent, UI primitive dependencies, and data module imports.

```mermaid
flowchart TD
    subgraph Shell["Shell"]
        Layout["layout.tsx"]
        Page["page.tsx"]
    end

    subgraph Nav_layer["Navigation"]
        Nav["Nav.tsx\n[Client]\nscrolled · activeSection · mobileOpen"]
        APNav["AnimatePresence\nmobile overlay"]
    end

    subgraph Terminal_layer["Terminal Intro"]
        Terminal["Terminal.tsx\n[Client]\nvisible · lines · currentCommand · exiting"]
    end

    subgraph Sections["Page Sections"]
        Hero["Hero.tsx\n[Client]\nwordIndex · showScrollHint"]
        About["About.tsx\n[Client]\ncounts"]
        Projects["Projects.tsx\n[Client]"]
        Research["Research.tsx\n[Client]"]
        Experience["Experience.tsx\n[Client]"]
        Skills["Skills.tsx\n[Client]"]
        Contact["Contact.tsx\n[Client]\nformData · submitStatus"]
    end

    subgraph UI["UI Primitives — /components/ui/"]
        SectionLabel["SectionLabel.tsx\nProps: number · label"]
        Tag["Tag.tsx\nProps: children · variant · status"]
        AOS["AnimateOnScroll.tsx\nProps: children · variant · delay · className\nuseInView from motion/react"]
    end

    subgraph Data["Data Layer — /data/"]
        DProjects["projects.ts\nProject[]"]
        DResearch["research.ts\nResearchPaper[]"]
        DExperience["experience.ts\nExperience[]"]
        DSkills["skills.ts\nSkillGroup[]"]
    end

    subgraph Lib["Library — /lib/"]
        Variants["variants.ts\nfadeUp · fadeIn · staggerContainer\nslideLeft · slideRight"]
    end

    Layout --> Page
    Page --> Terminal
    Page --> Nav
    Page --> Hero
    Page --> About
    Page --> Projects
    Page --> Research
    Page --> Experience
    Page --> Skills
    Page --> Contact

    Nav --> APNav

    Hero --> SectionLabel
    Hero --> AOS

    About --> SectionLabel
    About --> Tag
    About --> AOS

    Projects --> SectionLabel
    Projects --> Tag
    Projects --> AOS
    Projects --> DProjects

    Research --> SectionLabel
    Research --> Tag
    Research --> AOS
    Research --> DResearch

    Experience --> SectionLabel
    Experience --> AOS
    Experience --> DExperience

    Skills --> SectionLabel
    Skills --> AOS
    Skills --> DSkills

    Contact --> SectionLabel
    Contact --> AOS

    AOS --> Variants
    Nav --> Variants
    Terminal -.->|"exit animation only"| Variants
```

---

## 4. Data Architecture

All data is TypeScript-typed and imported at build time. No runtime fetching for page content.

```mermaid
classDiagram
    class Project {
        +string id
        +string title
        +string description
        +string longDescription?
        +string[] tags
        +string year
        +ProjectLinks links
        +boolean featured?
    }

    class ProjectLinks {
        +string github?
        +string demo?
        +string paper?
    }

    class ResearchPaper {
        +string id
        +string title
        +string subtitle?
        +string abstract
        +string conference
        +ResearchStatus status
        +string year
        +string[] tags
        +ResearchLinks links
    }

    class ResearchStatus {
        <<enumeration>>
        accepted
        under-review
        in-progress
    }

    class ResearchLinks {
        +string paper?
        +string arxiv?
        +string github?
    }

    class Experience {
        +string id
        +string role
        +string company
        +string period
        +string description
        +string[] bullets
        +string[] tags
    }

    class SkillGroup {
        +string label
        +string[] items
    }

    Project --> ProjectLinks
    ResearchPaper --> ResearchStatus
    ResearchPaper --> ResearchLinks
```

**Instances at build time:**

| File | Exported | Records |
|---|---|---|
| `data/projects.ts` | `Project[]` | 4 — daksha (featured), sdme, jansamadhan, orbimesh |
| `data/research.ts` | `ResearchPaper[]` | 2 — SDME Scopus, U-Net flood |
| `data/experience.ts` | `Experience[]` | 2 — Orbimesh, VNRVJIET Lab |
| `data/skills.ts` | `SkillGroup[]` | 4 — Languages, Frameworks, AI/ML, Research |

**Status badge color mapping (Tag component):**

| `status` | Text color | Background | Border |
|---|---|---|---|
| `accepted` | `#4AF89A` (`--success`) | `rgba(74, 248, 154, 0.10)` | `rgba(74, 248, 154, 0.25)` |
| `under-review` | `#F7C94A` (`--warning`) | `rgba(247, 201, 74, 0.10)` | `rgba(247, 201, 74, 0.25)` |
| `in-progress` | `--text-tertiary` | `--bg-secondary` | `--border` |

---

## 5. Client-State Inventory

Every piece of React state and every side-effect, mapped to the component that owns it.

### State Variables

| Component | Variable | Type | Initial | Purpose |
|---|---|---|---|---|
| `Nav.tsx` | `scrolled` | `boolean` | `false` | Triggers bottom border fade-in at scroll Y > 80px |
| `Nav.tsx` | `activeSection` | `string` | `''` | ID of section in viewport; drives nav link highlight |
| `Nav.tsx` | `mobileOpen` | `boolean` | `false` | Controls mobile overlay AnimatePresence visibility |
| `Terminal.tsx` | `visible` | `boolean` | `true` | Controls overlay mount; set `false` after exit animation |
| `Terminal.tsx` | `lines` | `TerminalLine[]` | `[]` | Accumulates rendered lines as the script queue executes |
| `Terminal.tsx` | `currentCommand` | `string` | `''` | Partial string being typed into the active command line |
| `Terminal.tsx` | `cursorVisible` | `boolean` | `true` | Drives 530ms blink toggle on `█` cursor |
| `Terminal.tsx` | `exiting` | `boolean` | `false` | Triggers Motion exit animation (opacity 1→0, y 0→-20) |
| `Hero.tsx` | `wordIndex` | `number` | `0` | Index into rotating words array; cycles every 2200ms |
| `Hero.tsx` | `showScrollHint` | `boolean` | `true` | Hides scroll hint after 3s via `setTimeout` |
| `About.tsx` | `counts` | `Record<string, number>` | all zeros | Animated count-up values; driven by `setInterval` on intersection |
| `Contact.tsx` | `formData` | `{name, email, message}` | `''` each | Controlled form field values |
| `Contact.tsx` | `submitStatus` | `'idle' \| 'submitting' \| 'success' \| 'error'` | `'idle'` | Drives button disabled state and inline feedback message |

### Effects

| Component | Trigger | Action |
|---|---|---|
| `Nav.tsx` | mount | `addEventListener('scroll')` → sets `scrolled` |
| `Nav.tsx` | mount | `IntersectionObserver` on all section `[id]` elements |
| `Nav.tsx` | mount | `addEventListener('keydown')` — Escape closes mobile menu |
| `Terminal.tsx` | mount | `sessionStorage` check; if seen, set `visible: false` immediately |
| `Terminal.tsx` | mount (if not seen) | Start script queue runner |
| `Terminal.tsx` | mount | `addEventListener('keydown')` — Escape triggers exit |
| `Terminal.tsx` | `exiting → true` | After 600ms Motion animation fires `onAnimationComplete`, write `sessionStorage`, set `visible: false` |
| `Hero.tsx` | mount | `setInterval(2200ms)` → increment `wordIndex` |
| `Hero.tsx` | mount | `setTimeout(3000ms)` → set `showScrollHint: false` |
| `About.tsx` | intersection fires | `setInterval` per stat count-up to target value |
| `AnimateOnScroll.tsx` | `useInView` fires | Motion `animate` prop switches `hidden` → `visible` |

---

## 6. Animation Pipeline

Two separate animation systems operate in parallel and never interact.

```mermaid
graph LR
    subgraph Shared["Shared Variant System — motion/react"]
        V["lib/variants.ts\nfadeUp · fadeIn · staggerContainer\nslideLeft · slideRight"]
        AOS2["AnimateOnScroll.tsx\nuseInView(ref, threshold: 0.2)\nmotion.div initial=hidden animate=visible"]
        MotionDiv["motion.div elements\nHero · About · Projects\nResearch · Experience · Skills · Contact"]
        AP2["AnimatePresence\nHero rotating word\nNav mobile overlay"]
        V --> AOS2
        AOS2 --> MotionDiv
        V --> AP2
    end

    subgraph Terminal_sys["Terminal Vanilla JS Engine — zero Motion dependency"]
        SS3["sessionStorage check\non mount"]
        Queue["Script queue array\n{type, content, delay}"]
        Runner["Queue runner\nrecursive setTimeout"]
        TypeInt["setInterval 45ms/char\ncommand lines only"]
        OutputInst["Output lines\ninstant append"]
        CursorBlink["setInterval 530ms\ntoggle cursorVisible"]
        ExitAnim2["motion.div\nopacity 1→0, y 0→-20\n600ms easeInOut\n(only Motion use in Terminal)"]
        SS3 -->|"not seen"| Queue
        Queue --> Runner
        Runner -->|"type: command"| TypeInt
        Runner -->|"type: output"| OutputInst
        Runner -->|"type: pause"| Runner
        Runner -->|"type: EXIT"| ExitAnim2
        CursorBlink -.->|"concurrent"| TypeInt
    end

    subgraph CSS_Only["CSS-Only — no JS"]
        ScrollProg["scroll-progress div\nanimation-timeline: scroll()\n@property --scroll\nno JS"]
        HeroBlob2["hero-blob div\nradial-gradient + blur(80px)\nstatic, no animation"]
        CardHover2["project-card:hover\ntransform translateY(-3px)\ntransition 200ms CSS only"]
        PRM2["prefers-reduced-motion\nanimation-duration: 0.01ms\ncovers all three systems"]
    end
```

**Variant-to-component assignment:**

| Variant | Used By |
|---|---|
| `fadeUp` | AnimateOnScroll default; Projects cards; Experience items; Skills grid; Contact |
| `fadeIn` | AnimateOnScroll optional; Hero description |
| `staggerContainer` | Projects card grid parent container |
| `slideLeft` | About left column |
| `slideRight` | About right column |
| `AnimatePresence mode="wait"` | Hero rotating word; Nav mobile overlay |

---

## 7. Terminal Boot Sequence

Exact state machine of `Terminal.tsx` from mount to unmount.

```mermaid
sequenceDiagram
    participant Browser
    participant Terminal as Terminal.tsx
    participant SS as sessionStorage
    participant Queue as Script Queue
    participant Timer as setInterval / setTimeout
    participant Motion as motion/react

    Browser->>Terminal: Component mounts (page.tsx renders)
    Terminal->>SS: getItem('intro_seen')

    alt 'intro_seen' is truthy
        SS-->>Terminal: 'true'
        Terminal->>Terminal: setVisible(false) — skip immediately
        Terminal-->>Browser: Component unmounts, hero visible
    else First visit
        SS-->>Terminal: null
        Terminal->>Timer: Start cursor blink interval (530ms)
        Terminal->>Queue: Begin queue runner

        Note over Queue,Timer: Phase 1 — Boot line
        Queue->>Terminal: Append output — "mahesh-portfolio [v2.0.0] — loading..."
        Queue->>Timer: pause 400ms

        Note over Queue,Timer: Phase 2 — whoami
        Queue->>Terminal: Render prompt "mahesh@dev:~$ "
        Queue->>Timer: type "whoami" at 45ms/char
        Timer-->>Terminal: Append chars to currentCommand
        Queue->>Timer: pause 300ms
        Queue->>Terminal: Append output "> engineering student. startup builder. researcher."
        Queue->>Timer: pause 500ms

        Note over Queue,Timer: Phase 3 — ls ./projects
        Queue->>Terminal: Render prompt
        Queue->>Timer: type "ls ./projects" at 45ms/char
        Queue->>Timer: pause 300ms
        Queue->>Terminal: Append output "> daksha/    sdme/    jansamadhan/    orbimesh/"
        Queue->>Timer: pause 500ms

        Note over Queue,Timer: Phase 4 — launch
        Queue->>Terminal: Render prompt
        Queue->>Timer: type "./launch_portfolio.sh" at 45ms/char
        Queue->>Timer: pause 200ms
        Queue->>Terminal: Append output "> Initializing  ████████████████████  100%"
        Queue->>Timer: pause 400ms
        Queue->>Terminal: Append output "> Done. Welcome."
        Queue->>Timer: pause 600ms

        Note over Queue,Motion: Phase 5 — Exit
        Queue->>Terminal: setExiting(true)
        Terminal->>Motion: Trigger motion.div — opacity 1→0, y 0→-20, 600ms easeInOut
        Motion-->>Terminal: onAnimationComplete fires
        Terminal->>SS: setItem('intro_seen', 'true')
        Terminal->>Terminal: setVisible(false)
        Terminal-->>Browser: Unmount — hero revealed beneath
    end

    alt User presses Escape OR clicks skip button
        Browser->>Terminal: keydown / onClick
        Terminal->>Timer: Clear all active intervals
        Terminal->>Queue: Abort queue runner
        Terminal->>Terminal: setExiting(true)
        Terminal->>Motion: Same exit animation (600ms)
        Motion-->>Terminal: onAnimationComplete
        Terminal->>SS: setItem('intro_seen', 'true')
        Terminal->>Terminal: setVisible(false)
        Terminal-->>Browser: Unmount
    end
```

**Script queue entry type:**

```ts
type ScriptEntry =
  | { type: 'output';  content: string }
  | { type: 'command'; content: string }
  | { type: 'pause';   delay: number   }
  | { type: 'EXIT'                     }
```

The runner processes entries head-to-tail: `output` appends instantly, `command` runs the 45ms/char typing engine, `pause` calls `setTimeout(next, delay)`, `EXIT` triggers the Motion exit animation.

---

## 8. Navigation and Active Section Tracking

Three independent behaviors compose into the Nav component's final visible state.

```mermaid
flowchart TD
    subgraph Mount["On Mount — useEffect"]
        E1["window.addEventListener\n'scroll', handleScroll"]
        E2["IntersectionObserver\nthreshold: 0.4\nobserves all section id elements"]
        E3["window.addEventListener\n'keydown'\nEscape → closeMobileMenu"]
    end

    subgraph Border["Scroll Border Behavior"]
        S1["handleScroll fires"]
        S2{"window.scrollY > 80?"}
        S3["setScrolled(true)\nborder-bottom: 1px solid --border\ntransition 200ms opacity"]
        S4["setScrolled(false)\nborder-bottom opacity 0"]
        S1 --> S2
        S2 -->|"yes"| S3
        S2 -->|"no"| S4
    end

    subgraph Active["Active Section Tracking"]
        IO_cb["IntersectionObserver callback\nentries.forEach"]
        IO_check{"entry.isIntersecting?"}
        IO_set["setActiveSection(entry.target.id)"]
        IO_style["Nav link with matching href\ncolor: --accent\nothers: --text-secondary"]
        IO_cb --> IO_check
        IO_check -->|"yes"| IO_set
        IO_set --> IO_style
    end

    subgraph Mobile["Mobile Hamburger — < 768px"]
        HB["Hamburger onClick\nsetMobileOpen(true)"]
        AP3["AnimatePresence\nconditionally renders overlay"]
        OV["Full-screen overlay\nbg: --bg-primary\nz-50\nmotion.div: opacity 0→1, y -20→0\nduration 250ms"]
        CL["Close button / link click\nsetMobileOpen(false)\nAnimatePresence exit plays"]
        HB --> AP3
        AP3 --> OV
        OV --> CL
    end

    Mount --> Border
    Mount --> Active
    Mount --> Mobile
```

**Nav link data:**

| Label | `href` | Section tracked |
|---|---|---|
| `01 about` | `#about` | `about` |
| `02 projects` | `#projects` | `projects` |
| `03 research` | `#research` | `research` |
| `resume ↗` | `/resume.pdf` (new tab) | — not a section |

The resume link is `<a target="_blank" rel="noopener noreferrer">` and is never highlighted as an active section.

---

## 9. Resume Distribution Strategy

Two independent entry points serve different user intents. Both pull from the static `/public` directory — no external service dependency.

```mermaid
graph LR
    subgraph Entry["Entry Points"]
        NavResume["Nav — 'resume ↗'\nhref=/resume.pdf\ntarget=_blank"]
        ContactDL["Contact — 'Download Resume'\nhref=/resume.pdf\ndownload='Mahesh_Resume.pdf'"]
    end

    subgraph Public["/public — static assets\nserved at root by Vercel CDN"]
        PDF_File["resume.pdf\n(renamed from Patnala_Maheshwar_VNRVJIET.pdf)\nunder 500KB"]
    end

    NavResume -->|"opens PDF in new browser tab\nbrowser renders inline"| PDF_File
    ContactDL -->|"HTML download attribute\nforces save dialog\nsaved as Mahesh_Resume.pdf"| PDF_File
    PDF_File --> User["Recruiter / Visitor"]
```

**Implementation detail:**

| Entry Point | Component | HTML element |
|---|---|---|
| Nav `resume ↗` | `Nav.tsx` | `<a href="/resume.pdf" target="_blank" rel="noopener noreferrer">resume ↗</a>` |
| Contact `Download Resume ↓` | `Contact.tsx` | `<a href="/resume.pdf" download="Mahesh_Resume.pdf">Download Resume ↓</a>` |

**File action required before build:** Rename `/public/Patnala_Maheshwar_VNRVJIET.pdf` → `/public/resume.pdf`. The `download` attribute controls the saved filename the browser presents regardless of the server-side path.

---

## Appendix A — CSS Variable Reference

| Variable | Value | Used in |
|---|---|---|
| `--bg-primary` | `#0C0C10` | Page background, terminal overlay |
| `--bg-secondary` | `#111116` | Cards, elevated surfaces |
| `--bg-tertiary` | `#16161D` | Card hover states |
| `--bg-overlay` | `#0C0C10F5` | Terminal fixed overlay |
| `--text-primary` | `#E8E8E2` | Main body text |
| `--text-secondary` | `#8A8A96` | Muted labels, metadata |
| `--text-tertiary` | `#4A4A58` | Placeholders, section labels |
| `--text-inverted` | `#0C0C10` | Text on accent backgrounds |
| `--accent` | `#7C6AF7` | Interactive elements, nav active, cursor |
| `--accent-dim` | `#7C6AF720` | Card borders on hover |
| `--accent-glow` | `#7C6AF740` | Card box-shadows |
| `--border` | `rgba(255, 255, 255, 0.07)` | Default borders |
| `--border-accent` | `rgba(124, 106, 247, 0.3)` | Hover border states |
| `--terminal-green` | `#4AF89A` | Terminal text and cursor only |
| `--terminal-dim` | `#4AF89A80` | Terminal secondary text |
| `--success` | `#4AF89A` | Research "accepted" badge |
| `--warning` | `#F7C94A` | Research "under-review" badge |
| `--error` | `#F76A6A` | Contact form error state |

---

## Appendix B — Section ID and Order

| Order | Component | `id` attribute | Nav label |
|---|---|---|---|
| 0 | `Terminal.tsx` | — (fixed overlay) | — |
| 1 | `Hero.tsx` | `hero` | — |
| 2 | `About.tsx` | `about` | `01 about` |
| 3 | `Projects.tsx` | `projects` | `02 projects` |
| 4 | `Research.tsx` | `research` | `03 research` |
| 5 | `Experience.tsx` | `experience` | — |
| 6 | `Skills.tsx` | `skills` | — |
| 7 | `Contact.tsx` | `contact` | — |

The `IntersectionObserver` in `Nav.tsx` watches all section IDs. Only the three with nav labels (`about`, `projects`, `research`) change the highlighted nav link. Scrolling into `experience`, `skills`, or `contact` updates `activeSection` state but leaves the last-active nav label highlighted — this is the intended behavior to avoid the nav going blank during the lower half of the page.

# CHANGES

## Navigation fix — scroll and focus (this session)

**Problem:** Opening a case-study page from a project card could leave the viewport scrolled partway down, and focus was not moved to the page heading.

**Root cause:** `scroll-behavior: smooth` was set globally on `html`. The browser's native scroll restoration (Back/Forward position memory) works by directly setting `scrollTop`, which a smooth-scroll override can interrupt. Additionally, no focus management existed on case-study pages, so keyboard users landed without a clear entry point.

**Changes:**

- `app/globals.css`: Replaced `html { scroll-behavior: smooth; }` with a scoped rule — smooth scroll only applies to `html:focus-within` and only when `prefers-reduced-motion: no-preference` is set. This restores native Back/Forward scroll-position behaviour while keeping smooth anchor scrolling for sighted mouse users.
- `next.config.mjs`: Added `experimental.scrollRestoration: true`. This tells the Next.js App Router to preserve the browser's scroll restoration mode rather than resetting it on every navigation.
- `components/ui/FocusHeading.tsx`: New client component. Placed just before the `<h1>` on every case-study page. On mount it moves keyboard focus to that position, which also scrolls the page to the top. Respects `prefers-reduced-motion`: when set, focus moves instantly with no animated scroll.
- `app/work/[slug]/page.tsx`: Imported and placed `<FocusHeading />` immediately before the `<h1>` in the case-study hero.

**Behaviour after fix:**
1. Opening a project from any card starts the page at the top.
2. Back/Forward restores the previous scroll position using the browser's native mechanism.
3. Keyboard focus lands on the heading, not on whatever was focused last.
4. `prefers-reduced-motion` users get no animated scroll.

---

## Draft case-study sections — four projects (this session)

**What was added:** New prose sections on Daksha, Research internship, Orbimesh and Vivlit, containing the text approved in the flagship case-study prompt. These sections only render when the `PREVIEW_DRAFTS` environment variable is set to a truthy value. The normal production build evaluates `process.env.PREVIEW_DRAFTS` as `undefined`, the spread expands to `[]`, and no draft content is included.

**Rule:** Only text explicitly written in the prompt was added. No claims, numbers, links, model names, methods, datasets, results or contributor names were invented.

### Daksha — sections added behind PREVIEW_DRAFTS
- `what-it-does`: what an applicant sees; agent pipeline steps (KYC, document checks, fraud, compliance, underwriting, transparency)
- `how-decision-works`: explicit scoring rules, risk grade, EBM explanation scores (not my contribution, stated clearly)
- `demo-challenge`: no real applicant data; interface walks through each step; synthetic demo data
- `where-it-stands`: prototype; simulated government integrations; in-memory state; stub human-review; LangGraph scaffold not used in demo

### Research internship — sections added behind PREVIEW_DRAFTS
- `context`: DRDO-funded project through DIA-CoE at IIT Hyderabad; closed project; high-level description only
- `contribution`: individual contributor; weekly cycle of reading papers, finding gaps, evaluating approaches, building, testing, reviewing
- `goals`: detection quality, real-time operation, edge device size — stated as goals, not results
- `learned`: reading research papers; turning them into a working design
- `where-it-stands`: ongoing

**Rules for this page:** No project title, no methods, no model names, no datasets, no results, no numbers, no applications, never "lead". All upheld.

### Orbimesh — sections added behind PREVIEW_DRAFTS
- `how-it-evolved`: three architectural changes; first version had fixed paths; later versions gave the model more freedom; tested end to end then shipped
- `what-i-learned`: the hardest part was understanding a client's business well enough to know what to automate
- `where-it-stands`: internship ended June 2026

Existing approved sections (problem, constraints, my contribution, engineering decisions, implementation, validation, results, limitations) are unchanged.

### Vivlit — sections added behind PREVIEW_DRAFTS
- `the-idea`: gifting for people who are far apart; personal letters and jars of notes instead of plain text
- `what-exists`: accounts, jars, e-cards, letter feature; supports text/voice/photos/links; timed jar reveals
- `what-i-want`: interface that feels special; Canva-level editability — stated as a goal, not done
- `where-it-stands`: usable, MVP stage, unfinished, still a startup idea

---

## Content cleanup — previous sessions

| Fix | File | Detail |
|---|---|---|
| KS-Main set to draft | projects.ts | `status: 'published'` → `'draft'`; excluded from sitemap, static params, project lists |
| Wildfire teamContext | projects.ts | Removed `[FILL: paper status…]` clause |
| Wildfire evidence removed | projects.ts | No link, no "private" claim, pending repo status confirmation |
| EY evidence removed | projects.ts | Same |
| EY gallery removed | projects.ts | Single image duplicating card; no value |
| CTF validation wording | projects.ts | "credentials still need to be removed" → "not currently linked" |
| EriMuga constraints | projects.ts | Removed editorial status note |
| EY implementation | projects.ts | Removed "walkthrough should use fixtures" instruction |
| EriMuga limitations | projects.ts | Removed "should stay visible in any deeper walkthrough" |
| Vivlit limitations | projects.ts | "Any future walkthrough…" replaced with factual privacy statement |
| Stats papers value | stats.ts | Replaced `[FILL:…]` instruction with intended text; `enabled: false` unchanged |

---

## Remaining unverified facts (open decisions — need owner input)

| # | Item |
|---|---|
| 1 | Email address — empty; contact section shows only Resume |
| 2 | GitHub profile URL — empty; nav/footer icon hidden |
| 3 | LinkedIn profile URL — empty; nav/footer icon hidden |
| 4 | EY repo URL — removed from public output; supply when ready |
| 5 | Wildfire repo URL — removed from public output; supply when ready |
| 6 | CTF repo URL — code comment only; supply after credential cleanup |
| 7 | Wildfire paper status — papers stat disabled; confirm ICICA 2026 presentation to enable |
| 8 | Formspree delivery — endpoint exists; delivery to inbox untested |
| 9 | Resume link access — URL valid; verify Drive sharing permits public access |
| 10 | EriMuga site — `erindmuga.com` failed TLS from two independent checks; verify in browser |
| 11 | Daksha OCR — Part B Q1: real browser OCR, mock server OCR, or both in the demoed version? |
| 12 | Orbimesh feature — Part B Q2: one feature taken from idea to working version? |
| 13 | Vivlit contribution split — Part B Q3: which parts did you build; what feels missing? |
15. **Navigation scroll & focus fix**: Enabled `experimental.scrollRestoration: true` in `next.config.mjs`, removed `scroll-behavior: smooth` from `html`, and added `FocusHeading` targeting `<h1>` (`preventScroll: true`).
    - *Why*: Opening a project/case study starts at the top with keyboard focus on the main heading, while Back/Forward preserves the previous scroll position.
16. **Flagship case-study sections & UI fixes**: Restored reduced section whitespace, 540px left-aligned Contact column, and clean `ProjectCard` image rendering (no placeholder monogram boxes); updated Featured CTA to `"Read the full story"` and added section-level `draft` flags for Daksha, Orbimesh, Research internship, and Vivlit.
    - *Why*: Fixes UI rendering issues and keeps draft case-study sections gated behind `PREVIEW_DRAFTS` with `"Draft, not published"` banners.
17. **Promoted all `/work/*` draft sections to production & refined typography**: Converted all draft case-study sections (`Daksha`, `Orbimesh`, `Research`, `Vivlit`) to permanent production sections without draft boxes, tightened `/work/*` vertical spacing, enlarged case-study body copy in `--color-ink` for clarity, and updated the Hero signature (`Mahesh`) to a larger `Great Vibes` cursive font.
    - *Why*: Ships the reviewed case studies cleanly and improves readability across `/work/*` and the Hero signature.
18. **Name-led Hero & mobile round top avatar**: Replaced the generic headline and script name with `Maheshwar Patnala`, the one-sentence support line, and invitation; removed `"thoughtful"` across hero, metadata, and Open Graph image; enlarged the desktop portrait (`340px`) and placed a compact round avatar (`88px`, `border-radius: 50%`) at the top of the mobile hero so headline, support line, buttons, and first stat fit above the fold.
    - *Why*: Leads with identity and keeps mobile first-screen compact without pushing work down.
19. **IntersectionObserver Navbar, smooth scrolling & light reveal motion**: Replaced the `rAF` scroll listener in `HeroAwareHeader` with `IntersectionObserver` for hero visibility (fading the reserved wordmark in after scrolling past the hero) and active nav link highlighting; added native CSS `scroll-behavior: smooth` (with `scroll-padding-top` and `prefers-reduced-motion: reduce`), `MobileNav` close-before-scroll, and `RevealObserver` (`opacity` + `12px` rise, visible by default without JS).
    - *Why*: Smooth navigation and subtle motion without scroll-linked JS loops or hiding content when JS is off.
20. **MP monogram favicon/icons & Open Graph update**: Generated `app/favicon.ico`, `app/icon.png` (512x512), and `app/apple-icon.png` (180x180) with `#0e0d0c` on `#f5efea` and `#f52100` accent; updated `opengraph-image.tsx` and meta description.
    - *Why*: Replaces the default Vercel tab icon and aligns social link previews with the new hero copy.
21. **Papers section, Contact card & 3-column Footer**: Added the three-card Papers section (`Presented`, `In preparation`, `Co-author`), `lib/contact.ts` with direct links (Email, GitHub, LinkedIn, Résumé) above/beside `"Or send a message"`, and a 3-column semantic `<footer>` (`Work` links + `Connect` links).
    - *Why*: Surfaces research papers and makes direct contact and navigation effortless from the bottom of the page.

# Maheshwar Patnala Portfolio

Next.js App Router portfolio for **Maheshwar Patnala**, positioned around thoughtful software, AI systems, and product engineering.

The site is built from the planning and requirements documents in [`archive/NEW/`](archive/NEW/). Public case studies use the approved high-level descriptions and attribution boundaries from the plan. Unverified metrics, restricted assets, and demo or source links that have not cleared review remain unpublished.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verify and build

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

The production build prerenders the current routes as static pages. Import this repository into Vercel and keep the detected Next.js framework, root directory, and `npm run build` command. No database, API keys, or Vercel Functions are required for the current site. The project targets Node.js 20.9 or newer. Vercel’s production domain is used for canonical metadata, `robots.txt`, and `sitemap.xml`; set `origin` in `content/site.ts` to override it with a custom canonical domain.

## Content and assets

- `content/site.ts` contains the positioning, navigation, and public destination settings.
- `content/site.ts` also controls the hero headshot path (`headshotSrc`) and canonical-origin override (`origin`). An empty `headshotSrc` shows the MP initials placeholder.
- `content/about.ts` contains the About copy, confirmed education, and selected interests.
- `content/projects.ts`, `content/experience.ts`, and `content/playground.ts` are the typed public content registries. They follow the plan's relationship labels, contribution boundaries, and evidence caveats.
- `lib/content/validation.ts` checks editorial records, public links, asset paths, the HTTPS Google Drive résumé destination, and required case-study sections during the build.
- Only approved media belongs under `public/`. Local materials waiting for approval belong outside `public/`.

The previous portfolio data and helper are preserved under `archive/legacy-app/` for reference; the old UI components have been removed. Archived files are not imported or included in active lint/typecheck or Vercel deployment uploads. Add reviewed material to the new content registries instead.

Project records with `status: 'draft'` or `status: 'withheld'` are excluded from public cards, routes, metadata, and the sitemap. The CTF platform is a published case study at `/work/ctf-platform`. KS-Main is a published scaffold at `/work/ks-main` until its description, stack, and repository are filled in. Never add confidential source, internal screenshots, client or participant data, or unapproved external links to public content.

The existing May 2026 résumé is kept in the ignored `private-assets/` directory. The public résumé button uses the Google Drive share URL configured as `resumeHref` in `content/site.ts`; update it there whenever the Drive file changes, and keep its sharing setting available to intended viewers. Configure email and social URLs in the same file when confirmed.

## Design and requirements

- [`Portfolio_Plan.md`](archive/NEW/Portfolio_Plan.md) — positioning, project priorities, evidence and visual direction.
- [`Portfolio_SSR.md`](archive/NEW/Portfolio_SSR.md) — site structure and functional requirements.
- [`Portfolio_LLD.md`](archive/NEW/Portfolio_LLD.md) — component boundaries, content contracts, route behavior, and SOLID design.

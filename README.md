# Mahesh's Portfolio

A minimalist, high-performance personal portfolio showcasing AI systems, research, and full-stack projects.

## About

This portfolio documents my journey as a **pre-final year CS (AI/ML) student** at **VNRVJIET, Hyderabad**, with production experience building:
- **Stateful multi-agent orchestration systems** at Orbimesh (Sweden-based startup)
- **ML-driven decision platforms** for loan/insurance underwriting and GST fraud detection
- **Full-stack civic-tech infrastructure** deployed at national scale

**Current focus:** Agentic AI systems, explainable ML, satellite computing, and geopolitical analysis.

### Key Achievements
- 🏆 **Top 1,000 of 83,000+ teams** — Amazon ML Challenge 2025 (SMAPE: 50.1)
- 📰 **2 Accepted Conference Publications** — ICICA 2026 (Wildfire Detection, Smart Irrigation)
- 🚀 **National Finalist** — India Innovates Hackathon (JanSamadhan Civic Platform)
- 💼 **AI Engineer @ Orbimesh** — Multi-agent orchestration, OAuth2 integrations, enterprise security hardening

## Why This Repo Exists

This portfolio is built to:
1. **Demonstrate full-stack execution** — from concept to production-deployed systems
2. **Showcase technical depth** — LangGraph agents, graph databases, explainable AI, satellite computing
3. **Document systems thinking** — end-to-end problem solving across ML, infrastructure, and product
4. **Be fully open** — source code visible for collaboration and feedback

## Tech Stack

- **Frontend:** Next.js (static export), React, Tailwind CSS v4, motion/react
- **Architecture:** Client-side rendering, no API routes, fully self-contained
- **Deployment:** Vercel CDN edge
- **Fonts:** Geist Sans + Geist Mono (Vercel)

## Features

✨ **Terminal Boot Sequence** — Custom typing animation on first visit  
📱 **Responsive Design** — Desktop, tablet, mobile optimized  
🎨 **Dark Mode Only** — Accent-driven color system  
⌨️ **Keyboard Navigation** — Full accessibility support  
🔍 **Active Section Tracking** — Dynamic nav highlighting  
📋 **Translucent Detail Cards** — Click projects/research/experience for full context  
🔄 **Resume Integration** — Resume data embedded in portfolio + PDF download  

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
npm run build
npm run start  # preview static export
```

The `out/` directory contains the static site ready for deployment to Vercel or any static host.

## Structure

```
components/
  ├── nav/         # Navigation with active section tracking
  ├── sections/    # Page sections (Hero, About, Projects, Research, etc.)
  └── ui/          # Reusable primitives (SectionLabel, Tag, DetailModal)
data/
  ├── projects.ts  # Featured projects with details
  ├── research.ts  # Published papers
  ├── experience.ts# Work experience
  └── skills.ts    # Technical skills organized by category
lib/
  └── variants.ts  # Motion animation variants
```

## About Me

**Mahesh Chandra Mouli Patnala**  
📧 maheshwarpatnala@gmail.com  
🔗 [LinkedIn](https://linkedin.com/in/maheshwarpatnala) | [GitHub](https://github.com/Space-Xplorer)

**Interests:** Agentic AI, graph databases, satellite computing, geopolitics, UI/UX design  
**Location:** Hyderabad, India (Open to remote work)

## License

Apache License 2.0 — see [LICENSE](./LICENSE) file for details.

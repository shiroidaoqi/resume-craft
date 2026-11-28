# resume-craft

[简体中文](./README.md) | **English**

An agent skill that turns a resume (PDF, text, Markdown, or Word) into a 6-slide, full-screen interactive online resume built with React, Vite, Tailwind CSS v4, Anime.js and Framer Motion.

![Resume Craft Interactive Demo](./assets/demo-walkthrough.gif)

## Features

- 6-slide full-screen deck with keyboard navigation, mobile touch swipe, and a bilingual 中文 / EN toggle
- **6 curated light-mode presets**, chosen interactively before the build starts
- Dual-layer flowing canvas background that dynamically adapts to any industry (code tokens, design specs, finance KPIs, clinical/research terms, or legal concepts), with `prefers-reduced-motion` support
- 3D mouse-tracking tilt cards (`TiltCard`), animated bar charts, elastic SVG radar chart
- Privacy-first contacts: phone and email are never shown visually; one click copies them
- Single-page A4 resume view with `@media print` / export to PDF
- `public/llms.txt` and Schema.org JSON-LD for AI crawlers

## Presets

| ID | Name | Canvas | Accent | Best for |
| :-- | :-- | :-- | :-- | :-- |
| A | Neo-Brutalist Swiss Tech | `#f4f6f9` | Cobalt `#1d4ed8` + Cyan `#06b6d4` | Engineers, AI-native, Tech & Product |
| B | Executive Glassmorphism | `#F4F6F9` | Navy `#1E3A8A → #2563EB` | Executives, Finance, Consulting, Corporate Counsel |
| C | Warm Editorial Paper | `#faf9f5` | Terracotta `#d97757 → #c96442` | Designers, writers, AI researchers, strategy |
| D | Linen & Forest Botanical | `#f3f4f1` | Forest `#065f46 → #047857` | ESG, compliance, healthcare, architecture |
| E | Swiss International Signal | `#f7f7f5` | Signal Red `#dc2626` | Architects, creative directors, litigators |
| F | Quiet Luxury Monochrome | `#F9F8F3` | Burgundy `#5B1E31` | Luxury, art direction, VC/PE, advisory |

Custom palettes are supported; see the guardrails in [references/style-presets.md](./references/style-presets.md).

## Industry-Adaptive Presentation

`resume-craft` works across any profession and dynamically adapts its **flowing Canvas tokens, charts, icons, and slide framing** to the candidate's domain:

| Industry | Flowing Canvas Examples | Tailored Presentation |
| :-- | :-- | :-- |
| Engineering / AI / Data | `async/await`, `O(log n)`, `CI/CD`, `SQL` | Architecture cards, stack radar, GitHub/Demo links |
| Product / Design | `8pt Grid`, `Design System`, `UX Flow` | Case-study cards, funnel metrics, craft matrix |
| Finance / Consulting / Exec | `ARR`, `EBITDA`, `M&A`, `CAGR`, `GTM` | Deal/KPI bar charts, horizontal executive stepper |
| Healthcare / Biotech / Research | `Clinical Trial`, `Peer-Reviewed`, `GMP` | R&D pipeline milestones, publications & grants |
| Legal / Compliance | `Governance`, `Compliance`, `Contract Audit` | Structured dossier timeline, deal & risk cards |
| Architecture / Ops / Education / etc. | 12–18 domain keywords extracted from the resume | Industry-matched metrics, icons & charts |

![6 Curated Color Presets](./assets/presets-gallery.png)

<details>
<summary>Individual Preset Previews (A–F)</summary>

| Preset A · Neo-Brutalist Swiss Tech | Preset B · Executive Glassmorphism |
| :---: | :---: |
| ![Preset A](./assets/preset-a.png) | ![Preset B](./assets/preset-b.png) |

| Preset C · Warm Editorial Paper | Preset D · Linen & Forest Botanical |
| :---: | :---: |
| ![Preset C](./assets/preset-c.png) | ![Preset D](./assets/preset-d.png) |

| Preset E · Swiss International Signal | Preset F · Quiet Luxury Monochrome |
| :---: | :---: |
| ![Preset E](./assets/preset-e.png) | ![Preset F](./assets/preset-f.png) |

</details>

## Install

Copy or clone this folder into your agent's skills directory:

| Agent | Location |
| :-- | :-- |
| Antigravity | `~/.agents/skills/resume-craft/` |
| Claude Code | `~/.claude/skills/resume-craft/` |
| Codex | `~/.codex/skills/resume-craft/` |
| OpenCode | `~/.config/opencode/skills/resume-craft/` |
| Workspace (Cursor, etc.) | `<project>/.agents/skills/resume-craft/` |

```bash
git clone https://github.com/shiroidaoqi/resume-craft.git ~/.agents/skills/resume-craft
```

## Usage

Give the agent your resume and say, for example:

> Use resume-craft to turn my resume at `./resume.pdf` into an online resume.

The agent reads the resume, asks which preset, language, and background motion you want, builds the project, and verifies it in a browser.

## Deploy

The generated site is a static Vite project: `npm run build` outputs `dist/`.

**Vercel**
```text
1. Import the repo at vercel.com/new (framework: Vite)
2. Build command: npm run build
3. Output directory: dist, then click Deploy
```

**Cloudflare Pages**
```text
1. Workers & Pages -> Create -> Pages -> connect your Git repo
2. Build command: npm run build
3. Build output directory: dist, then Save and Deploy
```

**GitHub Pages**
```text
1. For a project site (user.github.io/<repo>/), set base: '/<repo>/' in vite.config.ts
2. Run npm run build and publish dist/ (e.g. via GitHub Actions or the gh-pages branch)
3. Settings -> Pages -> select the source; user sites (<user>.github.io) keep base: '/'
```

## Structure

```text
resume-craft/
├── SKILL.md                      # Skill instructions and workflow
├── README.md                     # Primary Chinese README
├── README.en.md                  # English README
├── LICENSE
├── assets/                       # Anonymized preset screenshots & demo GIF
├── resources/
│   ├── resume.schema.ts          # Resume data schema
│   ├── TiltCard.tsx              # 3D tilt card component
│   └── FlowingCanvas.tsx         # Flowing canvas background
└── references/
    ├── style-presets.md          # Six presets plus custom palette guardrails
    └── animation-checklist.md    # Animation patterns and pitfalls
```

## License

MIT

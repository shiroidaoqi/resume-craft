# interactive-resume-builder

**English** | [简体中文](./README.zh-CN.md)

An agent skill that turns a resume (PDF, text, Markdown, Word) into a 6-slide, full-screen interactive online resume built with React, Vite, Tailwind CSS v4, Anime.js and Framer Motion.

一个 Agent Skill：把简历（PDF / 文本 / Markdown / Word）变成 6 页全屏交互式在线简历网站。

## Features / 特性

- 6-slide full-screen deck with keyboard navigation and a bilingual 中文 / EN toggle
- **6 curated light-mode presets**, chosen interactively before the build starts
- Flowing canvas background (code, industry keywords or statutes), with `prefers-reduced-motion` support
- 3D mouse-tracking tilt cards, animated bar charts, elastic SVG radar chart
- Privacy-first contacts: phone and email are never shown, one click copies them
- Single-page A4 resume view with print / export to PDF
- `public/llms.txt` and Schema.org JSON-LD for AI crawlers

## Presets / 配色预设

| ID | Name | Canvas | Accent | Best for |
| :-- | :-- | :-- | :-- | :-- |
| A | Neo-Brutalist Swiss Tech | `#f4f6f9` | Cobalt `#1d4ed8` + Cyan `#06b6d4` | Engineers, AI-native, Legal × AI |
| B | Executive Glassmorphism | `#F4F6F9` | Navy `#1E3A8A → #2563EB` | Corporate counsel, executives, finance, consulting |
| C | Warm Editorial Paper | `#faf9f5` | Terracotta `#d97757 → #c96442` | Designers, writers, AI researchers, strategy |
| D | Linen & Forest Botanical | `#f3f4f1` | Forest `#065f46 → #047857` | ESG, compliance, healthcare, architecture |
| E | Swiss International Signal | `#f7f7f5` | Signal Red `#dc2626` | Architects, litigators, creative directors |
| F | Quiet Luxury Monochrome | `#F9F8F3` | Burgundy `#5B1E31` | Luxury, art direction, VC/PE, advisory |

Custom palettes are supported; see the guardrails in [references/style-presets.md](./references/style-presets.md).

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

## Install / 安装

Copy this folder into your agent's skills directory:

| Agent | Location |
| :-- | :-- |
| Antigravity | `~/.agents/skills/interactive-resume-builder/` |
| Claude Code | `~/.claude/skills/interactive-resume-builder/` |
| Codex / Cursor / others | `<project>/.agents/skills/interactive-resume-builder/` |

```bash
git clone https://github.com/shiroidaoqi/interactive-resume-builder.git ~/.agents/skills/interactive-resume-builder
```

## Usage / 使用

Give the agent your resume and say, for example:

> Use interactive-resume-builder to turn my resume at `./resume.pdf` into an online resume.

The agent reads the resume, asks which preset, language and background motion you want, builds the project, and verifies it in a browser.

## Deploy / 一键上线部署

The generated site is a static Vite project: `npm run build` outputs `dist/`.
生成的网站是静态 Vite 项目：`npm run build` 会输出 `dist/`。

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

## Structure / 目录结构

```text
interactive-resume-builder/
├── SKILL.md                      # Skill instructions and workflow
├── README.md
├── README.zh-CN.md               # Chinese documentation
├── LICENSE
├── assets/                       # Anonymized preset preview screenshots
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

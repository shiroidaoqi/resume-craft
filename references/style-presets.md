# Style Presets Reference

Six curated light-mode presets. Avoid generic dark-neon "AI-slop" templates, and avoid muddy yellow/green tints behind light glass. Recommend one based on the candidate's role, but let the user choose.

| ID | Name | Canvas | Accent | Best for |
| :-- | :-- | :-- | :-- | :-- |
| A | Neo-Brutalist Swiss Tech | `#f4f6f9` | Cobalt `#1d4ed8` + Cyan `#06b6d4` | Engineers, AI-native, Tech & Product builders |
| B | Executive Glassmorphism | `#F4F6F9` | Navy `#1E3A8A → #2563EB` | Executives, Finance, Consulting, Corporate Counsel |
| C | Warm Editorial Paper | `#faf9f5` | Terracotta `#d97757 → #c96442` | Product designers, writers, AI researchers, strategy |
| D | Linen & Forest Botanical | `#f3f4f1` | Forest `#065f46 → #047857` | ESG, compliance, healthcare/biotech, architecture |
| E | Swiss International Signal | `#f7f7f5` | Signal Red `#dc2626` | Architects, industrial designers, creative directors, litigators |
| F | Quiet Luxury Monochrome | `#F9F8F3` | Burgundy `#5B1E31` | Luxury/fashion, art direction, VC/PE, boutique advisory |

---

## Preset A — Neo-Brutalist Swiss Tech
- **Canvas**: `#f4f6f9` with a `60px × 60px` grid (`rgba(0, 0, 0, 0.055)`)
- **Cards**: `#ffffff`, `border-[3px]`/`border-[4px]` solid `#000000`, no border radius
- **Shadows**: hard offset `4px 4px 0 #000`, growing to `10px 10px 0 rgba(0,0,0,0.92)` on `TiltCard` hover
- **Accents**: Cobalt `#1d4ed8`, Cyan `#06b6d4`, Emerald `#10b981` for copied/verified states
- **Type**: `Instrument Serif` / `Noto Serif SC` (display), `JetBrains Mono` (badges), `Noto Sans SC` (body)
- **Chrome**: context-aware `CustomCursor` (`GO`, `VIEW`, `COPY`, `PDF`, `SWITCH`, `NEXT`, `PREV`), 5 low-opacity floating shapes, and `FlowingCanvas` (`./resources/FlowingCanvas.tsx`) populated with industry-matched tokens
- **Canvas text colors**: `#1d4ed8`, `#06b6d4`, `#0f172a`

## Preset B — Executive Glassmorphism
- **Canvas**: `#F4F6F9` + subtle `60px` grid (`rgba(30, 58, 138, 0.035)`)
- **Refraction orbs** (cool-toned, behind glass):
  - `h-[720px] w-[720px] rounded-full bg-[#DBEAFE]/55 blur-[150px]` (top-left)
  - `h-[700px] w-[700px] rounded-full bg-[#E0E7FF]/50 blur-[150px]` (mid-right)
- **Frosted pearl glass (`.exec-glass`)**:
  ```css
  background: rgba(255, 255, 255, 0.65);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.90);
  box-shadow:
    0 24px 48px -12px rgba(15, 23, 42, 0.08),
    0 12px 24px -6px rgba(30, 58, 138, 0.07),
    0 2px 6px rgba(15, 23, 42, 0.03),
    inset 0 1px 0 rgba(255, 255, 255, 0.96);
  ```
- **Accent**: Executive Navy gradient `#1E3A8A → #2563EB`
- **Tactile icon shadow (`.icon-tactile`)**:
  ```css
  box-shadow:
    0 10px 22px -4px rgba(30, 58, 138, 0.42),
    0 4px 10px -2px rgba(15, 23, 42, 0.12),
    inset 0 1px 1px rgba(255, 255, 255, 0.45);
  ```
- **Layout**: rounded `2xl`/`3xl` cards, horizontal 4-stage career stepper, vertical + horizontal bar charts, SVG radar with `drop-shadow(0 6px 12px rgba(37, 99, 235, 0.28))`
- **Canvas**: 2-layer depth-of-field `FlowingCanvas` (`./resources/FlowingCanvas.tsx`) populated dynamically with the candidate's industry terms; text colors `#1E3A8A`, `#475569`, `#0F172A`, `#2563EB`

## Preset C — Warm Editorial Paper
- **Canvas**: `#faf9f5` oat cream, optional gradient to `#fdf4ef` / `#f3f0e8`; no grid, faint paper-grain optional
- **Cards**: `#ffffff` surface, `rounded-2xl` (`16px`), `1px solid #e6e4dd` warm stone border
- **Shadows**: rest `0 10px 28px -10px rgba(20,20,19,0.09)`; hover `0 16px 36px -12px rgba(20,20,19,0.14)` with `translateY(-2px)`; no inset highlights
- **Ink**: `#262624` warm charcoal; secondary text `#6b6a65`
- **Accent**: Terracotta `#d97757 → #c96442`; soft clay tint `#fdf3ef`
- **Type**: `Newsreader` or `Source Serif 4` (display, tight `-0.01em` tracking), `Inter` (body), `Noto Serif SC` / `Noto Sans SC` for CJK, `JetBrains Mono` for small badges
- **Career slide**: vertical timeline. A `1px #e6e4dd` spine on the left, `10px` terracotta dot nodes, one editorial card per role to the right with role in serif and dates in muted mono
- **Charts**: horizontal bars with `8px` height, `#efece4` track, terracotta gradient fill, rounded ends. Radar uses a `#d97757` stroke at `2px`, `rgba(217,119,87,0.14)` fill, `#e6e4dd` grid rings, and `drop-shadow(0 4px 10px rgba(201,100,66,0.18))`
- **Canvas text colors**: `#d97757`, `#6b6a65`, `#c96442`
- Keep terracotta to badges, bars, and one hero element so the page does not turn pink-gray.

## Preset D — Linen & Forest Botanical
- **Canvas**: `#f3f4f1` linen + `60px` grid (`rgba(17,24,39,0.05)`)
- **Cards**: `#ffffff` surface, `rounded-xl` (`12px`), `1px solid #111827` border (use `rgba(17,24,39,0.12)` for secondary cards)
- **Shadows**: rest `0 8px 24px -12px rgba(6,95,70,0.16)`; hover `0 14px 32px -12px rgba(6,95,70,0.24)`, border shifts to `#065f46`
- **Ink**: `#111827`; secondary `#374151`
- **Accent**: Forest `#065f46 → #047857`; mint highlight `#d1fae5`. Do not add a green orb behind glass; keep mint as flat chip fills only
- **Type**: `Fraunces` (display), `Inter` (body), `Noto Serif SC` / `Noto Sans SC` for CJK, `IBM Plex Mono` (badges)
- **Career slide**: expandable accordion. Stacked full-width rows with company, role, and dates collapsed. Clicking opens bullets with a `250ms` height transition, and the active row gets a `3px #065f46` left rule and `#d1fae5` header tint
- **Charts**: vertical bars `#047857` on a `#e5e7e0` track with `4px` top radius. Radar uses a `#065f46` stroke at `2px`, `rgba(4,120,87,0.15)` fill, `rgba(17,24,39,0.10)` grid, and `drop-shadow(0 4px 10px rgba(6,95,70,0.20))`
- **Canvas text colors**: `#065f46`, `#047857`, `#374151`

## Preset E — Swiss International Signal
- **Canvas**: `#f7f7f5` paper + `60px` grid (`rgba(17,17,17,0.045)`)
- **Cards**: `#ffffff` surface, `border-radius: 0`, `2px solid #111111` border; no fill tints
- **Shadows**: none at rest; hover uses `6px 6px 0 #dc2626` hard offset with `translate(-2px,-2px)`
- **Ink**: `#111111`; secondary `#52525b`
- **Accent**: Signal Red `#dc2626`, deep `#991b1b`; use red sparingly (one badge, bars, hover states)
- **Type**: `Archivo` / `Helvetica Neue` (display, weight 800, `-0.04em` tracking, strong size contrast, e.g. `96px` vs `12px` labels), `Inter` (body), `Noto Sans SC` for CJK, `IBM Plex Mono` (uppercase labels, `0.12em` tracking)
- **Career slide**: horizontal stepper on a `2px #111111` rule with square `14px` nodes, active node filled `#dc2626`. Large numerals (`01`, `02`...) above each stage, content in a strict column grid. Stacks vertically below `768px`
- **Charts**: flat bars `12px` tall in `#111111` with the top skill in `#dc2626`, `#e4e4e0` track, no radius. Radar uses a `#111111` stroke at `2px`, `rgba(220,38,38,0.10)` fill, straight `#d4d4d0` grid lines, and no drop shadow
- **Canvas text colors**: `#dc2626`, `#111111`, `#52525b`

## Preset F — Quiet Luxury Monochrome
- **Canvas**: `#F9F8F3` bone white; rules and dividers `#EBEBEB`
- **Ink**: `#141414`; muted text `#8C8275`
- **Accent**: Deep Burgundy `#5B1E31` (alternative: smoked slate-violet `#5B4B8A`), used only on CTAs and active states
- **Cards**: `#FFFFFF` or transparent surface, `border-radius: 2px`, `1px solid #EBEBEB` hairline border; generous `40–56px` padding
- **Shadows**: minimal; rest none or `0 1px 2px rgba(20,20,20,0.04)`; hover `0 12px 32px -16px rgba(20,20,20,0.12)` and border darkens to `#D8D6CE`
- **Layout**: generous whitespace, thin hairline borders, minimal shadows
- **Type**: `Cormorant Garamond` or `Playfair Display` (display, light weight, `0.01em` tracking), `Jost` or `Inter` (body), `Noto Serif SC` / `Noto Sans SC` for CJK, small caps labels at `0.18em` tracking
- **Career slide**: vertical timeline with a `1px #EBEBEB` hairline spine and `6px` hollow circle nodes (`1px #141414`, active filled `#5B1E31`). Dates sit in a left column in muted `#8C8275`, with wide spacing between roles
- **Charts**: ultra-thin `2px` line bars in `#141414` on an `#EBEBEB` track, with the active one in `#5B1E31`. Radar uses a `#141414` stroke at `1px`, `rgba(91,30,49,0.06)` fill, `#EBEBEB` grid rings, and no drop shadow
- **Canvas text colors**: `#5B1E31`, `#8C8275`, `#141414`

---

## Custom Palette Guardrails
When the user supplies their own colors:
- Keep text contrast at 4.5:1 or better against its background.
- Use at most 2 neutral bases and 1–2 accents.
- Do not put yellow or green refraction orbs behind light glass; they read as muddy.
- Avoid dark-neon rainbow gradients.
- Update the flowing canvas text colors to match the chosen accents.

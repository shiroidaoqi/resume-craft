# Animation & Engineering Checklist

## Proven Anime.js Patterns
1. **Hero 3D title flip**: wrap lines in `.perspective-1500.preserve-3d`; animate `.hero-title-line` with `rotateX: [-42, 0]`, `translateY: [38, 0]`, `delay: anime.stagger(115)`, `easing: 'easeOutQuint'`.
2. **Character-by-character bio**: split the bio into `<span className="hero-bio-char inline-block">` (keep spaces with `whiteSpace: 'pre'`); animate `opacity: [0, 1]`, `translateY: [8, 0]`, `delay: anime.stagger(10)`.
3. **3D mouse-tracking `TiltCard`**: compute normalized `(px, py)` in `onMouseMove`; apply `perspective(1200px) rotateX(...) rotateY(...) scale(1.012)` with an optional `mix-blend-overlay` radial glare.
4. **Elastic SVG radar**: set `style={{ transformOrigin: '${cx}px ${cy}px' }}` on the `<polygon>`; animate `scale: [0, 1]` with `easeOutElastic(1, 0.72)`, then stagger vertex circles with `easeOutBack(1.8)`.
5. **Dual-layer flowing canvas**: far streams (`10px`, alpha `0.06–0.11`, speed `0.32–0.67`) and near streams (`12.5px`, alpha `0.14–0.22`, speed `0.75–1.45`), 2–3 trailing items each. Respect `prefers-reduced-motion`.

## Pitfalls to Avoid
- **Do not use Tailwind `transition-all` on Anime.js `scaleX` bars**: CSS transitions fight the per-frame updates and stall bars at ~25%. Use `transition-[filter]`.
- **Do not wrap `<App />` in `<StrictMode>`**: dev double-invoke runs `tl.pause()` in cleanup before timelines settle.
- **Avoid `AnimatePresence mode="wait"` for rapid slide switching**: use `mode="popLayout"` or plain conditional rendering with per-slide Anime.js timelines, otherwise `<main>` can end up blank.
- **Bottom clearance**: give tall slides `pb-28` so cards never clip behind the fixed bottom nav pill.
- **Duplicate JSX `style`**: when adding SVG `filter: drop-shadow(...)`, merge it into the existing `style` object (two `style` props fail `tsc`).

## 1-Page A4 Print Modal Spec
Add to `src/index.css`:
- `@media print`: hide `header`, `main`, `.no-print`, grids, and `.fixed:not(.print-modal-root)`.
- `.print-modal-root { position: static !important; padding: 0 !important; background: #fff !important; }`
- `.print-sheet { border: none !important; box-shadow: none !important; max-width: 100% !important; padding: 0 !important; }`
- Trigger with `window.print()` from the modal's `打印 / 导出 PDF` button.


## Mobile & Touch Guidelines
- **Custom cursor**: gate any custom cursor (CSS and JS) strictly behind `@media (pointer: fine)`, e.g. `@media (pointer: fine) { body { cursor: none; } .custom-cursor { display: block; } }` with `.custom-cursor { display: none; }` by default. Touch devices must never show a stuck cursor.
- **Swipe navigation**: on mobile viewports, support horizontal swipe for slide navigation. Record `touches[0].clientX` in `onTouchStart`; in `onTouchEnd` compute the delta from `changedTouches[0].clientX`. If `|dx| > 50` and `|dx|` exceeds the vertical delta, go next (dx < 0) or previous (dx > 0).
- **Hover effects**: skip mouse-tracking tilt/glare on touch (`pointer: coarse`); keep tap targets at least 44px.

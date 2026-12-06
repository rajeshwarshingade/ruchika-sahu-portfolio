# Wheel Atlas Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans. Steps use checkbox syntax for tracking.

**Goal:** Add an orbital project wheel, three new chart wheels and a scroll-progress ring.

**Architecture:** `ProjectAtlas` is a client SVG wheel driven by `PROJECTS`. `QaCharts` gains radial, radar and gauge panels driven by new data. `ScrollRing` is a client component reading scroll progress. Styles extend the rose/Teko system.

**Tech Stack:** Next.js 16 static export, React 19, TypeScript, Tailwind v4, inline SVG/CSS. No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-06-wheel-atlas-design.md`

## Constraints

- Static export only; no runtime data fetching.
- No invented project defects; risk content stays "failure modes tested for".
- Charts carry `Illustrative pattern from manual testing practice, not a survey.`
- All motion collapses under `prefers-reduced-motion: reduce`.
- Keyboard: wheel nodes focusable, `aria-pressed`, panels `aria-live="polite"`.
- Rose tokens only. No horizontal overflow at 390px.
- Verification: `npm run lint`, the static build, DOM checks in the browser.

## Review focus

- Selecting a node must rotate the orbit so that node is at 12 o'clock, and the
  detail panel must match.
- Node labels and hub text must not clip at 390px.
- Radar and gauge must show final values with reduced motion, no animation.
- Scroll ring must not cover the footer contact links on mobile.

---

### Task 1: Data

- [ ] Add `QA_SEVERITY` and `QA_EFFORT` to `src/data/profile.ts`.
- [ ] Run `npm run lint`.

### Task 2: Project atlas

- [ ] Create `src/components/ProjectAtlas.tsx`: 440 viewBox, orbit 150, six
      initialled nodes, idle drift, rotation on select, detail card with link
      or `Demo on request`, hidden mirrored list, `aria-live` panel.
- [ ] Mount in a new `#atlas` section between Projects and QA Lab.
- [ ] Add CSS for orbit, nodes, hub, detail and reduced motion.
- [ ] Verify: six nodes, selection rotates and updates, keyboard works.

### Task 3: Radial bars, radar, gauge

- [ ] Add three panels to `src/components/QaCharts.tsx`, animated from a
      `ready` flag and labelled with the standard note.
- [ ] Add styles; layout stays two columns with the flow full width.
- [ ] Verify: four severity arcs, six radar axes, gauge needle, all values as
      text.

### Task 4: Scroll ring

- [ ] Create `src/components/ScrollRing.tsx`: progress ring fixed bottom-right,
      appears after 400px, click returns to top, reduced-motion aware.
- [ ] Mount once in `page.tsx`; add styles.
- [ ] Verify: hidden at top, visible after scroll, progress updates.

### Task 5: Verify and deploy

- [ ] Lint, build twice with Pages env vars, Lighthouse accessibility.
- [ ] Check 390px iframe for overflow and clipping.
- [ ] Commit, push, watch Pages, verify live plus Vercel.

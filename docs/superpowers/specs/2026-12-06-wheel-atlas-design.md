# Wheel atlas layer — more wheels, more chart shapes

Date: 2026-12-06
Status: proposed

## Intent

Add visual variety across the portfolio without losing scannability. The
existing project cards stay. A new orbital wheel gives the projects a second,
more spatial entry point, and the QA Lab gains three chart shapes that are
visually distinct from the existing donut and bar pair.

Everything remains honest: project content is failure modes tested for; every
chart is labelled as an illustrative pattern, not a survey.

## Goals

- An orbital **Project atlas** wheel for the six products.
- Three new animated chart wheels in the QA Lab: radial bars, a radar, a gauge.
- A scroll-progress ring that doubles as a back-to-top control.
- Five distinct wheel/arc treatments on the page, each with a different job.
- Keyboard accessible, reduced-motion safe, no new dependencies.

## Non-goals

- Replacing the project cards.
- A random spin-to-pick game.
- Presenting any chart as measured client data.
- New pages or routes.

## Anti-goals

- Wheels that are decorative but do not change a panel.
- Two charts that encode the same numbers the same way.
- Motion that cannot be stopped.

## Approaches considered

1. Replace the project grid with one large wheel. Dramatic, but the cards are
   the scannable evidence and a wheel hides five of six projects at a time.
2. Add a separate atlas section and new chart shapes (chosen). Keeps the cards,
   adds a spatial index, and varies the chart language.
3. A playable spin-to-pick wheel. Fun for ten seconds, then an obstacle to the
   person actually reading.

## Components

### 1. Project atlas (`src/components/ProjectAtlas.tsx`)

- SVG orbit, 440 viewBox, centre `220,220`, orbit radius `150`.
- Six nodes, one per `PROJECTS` entry, initialled `VT / SF / KT / OL / TP / VR`.
- Idle: dashed orbit drifts slowly; nodes breathe on a stagger.
- Hover/focus: node grows, its ring fills rose, the name appears in the hub.
- Select: the orbit rotates so the chosen node sits at 12 o'clock, the node
  gets a solid rose fill, and the detail card beside it updates.
- Detail card: name, kind, blurb, two risk-area chips, and `Open live project`
  or the muted `Demo on request`.
- Keyboard: nodes are buttons; Enter/Space selects; `aria-pressed` marks the
  active node. A visually hidden list mirrors the same actions for screen
  readers.
- Placement: its own `#atlas` section between **Projects** and **QA Lab**, so
  the cards stay the primary reading path.

### 2. New chart wheels (`QaCharts.tsx`)

Three new panels, each with the standard note line:

- **Radial bars — severity mix.** Four arcs (Critical, High, Medium, Low) drawn
  from the centre outward, animated sweep, value at the arc end.
  Data: `QA_SEVERITY` (8 / 18 / 42 / 32).
- **Radar — where testing effort goes.** Six axes, one per QA stage, joined by
  an animated polygon with faint grid rings.
  Data: `QA_EFFORT` (Detect 22, Reproduce 14, Report 18, Fix 10, Retest 16,
  Prevent 20).
- **Gauge — fix cost at production.** A 180-degree arc scaled to the largest
  `QA_CHART_COSTS` value, with an animated needle and the multiplier in the
  middle. Derived from existing cost data, not a new statistic.

The charts grid becomes two columns; the flow diagram remains full width.

### 3. Scroll ring (`src/components/ScrollRing.tsx`)

- Fixed bottom-right, appears after 400px of scroll.
- SVG ring whose `stroke-dashoffset` tracks document progress.
- Click scrolls to top; respects reduced motion (`auto` instead of `smooth`).
- `aria-label="Back to top"`, hidden from the tab order while invisible.

## Data additions (`src/data/profile.ts`)

```ts
export const QA_SEVERITY = [
  { label: "Critical", value: 8 },
  { label: "High", value: 18 },
  { label: "Medium", value: 42 },
  { label: "Low", value: 32 },
];

export const QA_EFFORT = [
  { label: "Detect", value: 22 },
  { label: "Reproduce", value: 14 },
  { label: "Report", value: 18 },
  { label: "Fix", value: 10 },
  { label: "Retest", value: 16 },
  { label: "Prevent", value: 20 },
];
```

## Visual language

- Atlas nodes use ink numbers on blush wells; active is solid rose.
- Radial bars use the existing five-step rose ramp, dark to light.
- Radar uses a rose fill at 0.18 opacity with a 2px rose stroke and grid rings
  in `--color-line`.
- Gauge track is `--color-surface-deep`; the value arc runs rose-soft to brand.
- The scroll ring matches the header's target mark: thin line, rose progress.

## Motion

- Orbit rotation: 700ms spring-ish ease on selection; 120s drift when idle.
- Node hover: 180ms scale and fill.
- Radial arcs: 900ms sweep with stagger.
- Radar polygon: 800ms scale from centre plus opacity.
- Gauge needle: 900ms rotation with slight overshoot.
- Scroll ring: progress follows scroll directly, no easing lag.
- All of it collapses under `prefers-reduced-motion`; every panel still shows
  final values without animation.

## Accessibility and layout

- No horizontal overflow at 390px; atlas scales to its column.
- Atlas nodes >= 44px hit area.
- Chart values are present as text, not only in the graphic.
- The atlas detail panel is `aria-live="polite"`.

## Files

- `src/data/profile.ts` — `QA_SEVERITY`, `QA_EFFORT`.
- `src/components/ProjectAtlas.tsx` — new.
- `src/components/ScrollRing.tsx` — new.
- `src/components/QaCharts.tsx` — three new panels.
- `src/app/page.tsx` — mount atlas and scroll ring.
- `src/app/globals.css` — atlas, radial, radar, gauge and ring styles.

## Left to the builder

Exact node colours, label offsets, radar axis positions, gauge geometry and
responsive breakpoints, within the tokens and constraints above.

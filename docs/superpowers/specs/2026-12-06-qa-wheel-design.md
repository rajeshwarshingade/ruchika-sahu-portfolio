# QA Lab — interactive wheel, charts and detail cards

Date: 2026-12-06
Status: proposed

## Intent

The portfolio currently lists what Ruchika checks on each product. This addition
shows *how* she thinks about a defect: how it is detected, reproduced, reported,
fixed, re-tested and prevented. The centrepiece is an animated radial wheel that
drills from stage to sub-step. Supporting animated charts and a problem → fix →
prevention diagram explain common development and testing failures.

It has to remain honest: no invented defect histories attached to real products.

## Goals

- One interactive radial wheel below Projects, keyboard accessible.
- A drill-down: selecting an outer stage reveals an inner ring of sub-steps.
- Per-project tabs that show *common failure modes I test for*, not claimed bugs.
- Three animated visuals: a defect-category donut, a severity/impact bar chart, and
  a symptom → cause → fix → prevention flow diagram.
- Detail cards with a real link button to the live product where one exists.
- Fits the existing light rose + Teko design and static export.

## Non-goals

- No charting library; no server; no analytics; no new pages.
- No claim that any specific bug was found in a specific product.
- No measured statistics presented as survey data.

## Anti-goals

- A decorative wheel that does not change the panel.
- Six duplicated wheel components.
- Motion that ignores `prefers-reduced-motion`.

## Approaches considered

1. **Six separate per-project wheels.** Most literal, but six copies of the same
   component, six content sets, and the invented-defect risk.
2. **One generic craft wheel only.** Cheapest, but drops the per-project request.
3. **One reusable wheel + tabbed modes (chosen).** "The QA loop" tab holds the
   craft stages; each project tab reuses the same wheel with that product's risk
   areas. Honest, one component, matches the request.

## Content model (added to `src/data/profile.ts`)

```ts
export type QaStage = {
  id: string;
  label: string;          // wedge label
  kicker: string;         // panel eyebrow
  summary: string;        // panel intro
  items: QaItem[];        // inner ring
};

export type QaItem = {
  label: string;
  symptom: string;        // what the visitor sees
  cause: string;          // why it happens
  fix: string;            // the correction
  prevent: string;        // the habit that stops it recurring
};

export const QA_STAGES: QaStage[];   // 6 stages × 3 sub-steps
export const QA_CHARTS;              // donut slices, bars, flow
```

- **Stages:** Detect, Reproduce, Report, Fix, Retest, Prevent.
- **Project tabs:** `PROJECTS` gains `riskAreas: { label, risk, check }[]`
  (5 per product, derived from the existing "what I check" entries plus the
  obvious failure mode behind each).
- Every chart carries a one-line note: *illustrative pattern, not a survey*.

## Interaction

- **Outer ring:** six wedge buttons. Clicking or pressing Enter rotates the ring
  so the chosen stage sits at the top and opens its inner ring.
- **Inner ring:** three sub-step buttons for the active stage. Selecting one
  updates the panel to symptom → cause → fix → prevention.
- **Centre hub:** active stage name and a "back" control when a sub-step is open.
- **Tabs:** "The QA loop" plus one per project. Project mode swaps the wheel
  labels to risk areas and the panel to *what can go wrong / what I check* with
  an **Open live project** button.
- Panel updates announce through `aria-live="polite"`.
- All wedge groups are focusable with visible focus; `aria-pressed` marks the
  active wedge.

## Visual and motion

- SVG donut wheel, ~420–460px, rose segment fills at varying tints, selected
  wedge in solid brand.
- Ring rotates with a 420ms spring-ish ease; inner ring fades/scales in; panel
  cross-fades.
- Charts draw once on mount (stroke-dashoffset / width) and redraw when the tab
  changes.
- Under `prefers-reduced-motion`, transforms and draw animations collapse.

## Placement

New `#qa-lab` section between **Projects** and **Process**. Desktop: wheel left,
detail panel right; charts in a two-column row beneath. Mobile: wheel centred,
panel and charts stacked.

## Files

- `src/data/profile.ts` — stages, items, chart data, project `riskAreas`.
- `src/components/QaWheel.tsx` — reusable SVG wheel.
- `src/components/QaLab.tsx` — tabs, state, panel, charts.
- `src/app/page.tsx` — mount the section.
- `src/app/globals.css` — wheel, chart and motion styles.
- `src/components/Icons.tsx` — any missing glyphs.

## Left to the builder

Exact copy, segment colour steps, chart proportions, and responsive breakpoints,
within the tokens and constraints above.

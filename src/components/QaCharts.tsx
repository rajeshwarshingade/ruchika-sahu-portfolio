"use client";

import { useEffect, useMemo, useState } from "react";

import {
  QA_CHART_CATEGORIES,
  QA_CHART_COSTS,
  QA_EFFORT,
  QA_FLOWS,
  QA_SEVERITY,
} from "@/data/profile";

const DONUT_COLOURS = ["#b3165c", "#d6337a", "#e86fa4", "#f0a6c4", "#f6cede"];
const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CHART_NOTE =
  "Illustrative pattern from manual testing practice, not a survey.";

/** Point on a circle, with 0 degrees at three o'clock and angles clockwise. */
function polarPoint(cx: number, cy: number, r: number, angle: number) {
  const rad = (angle * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

/** Clockwise arc between two angles. */
function arcPath(cx: number, cy: number, r: number, start: number, end: number) {
  const from = polarPoint(cx, cy, r, start);
  const to = polarPoint(cx, cy, r, end);
  const largeArc = end - start > 180 ? 1 : 0;
  return `M ${from.x.toFixed(2)} ${from.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${to.x.toFixed(2)} ${to.y.toFixed(2)}`;
}

const SEVERITY_MAX = Math.max(...QA_SEVERITY.map((entry) => entry.value));
const EFFORT_MAX = Math.max(...QA_EFFORT.map((entry) => entry.value));
const PRODUCTION = QA_CHART_COSTS[QA_CHART_COSTS.length - 1];
const EARLIEST = QA_CHART_COSTS[0];
const COST_RATIO = PRODUCTION.value / EARLIEST.value;
const COST_TOTAL = QA_CHART_COSTS.reduce((sum, entry) => sum + entry.value, 0);
const LATE_COST = QA_CHART_COSTS.slice(-2).reduce(
  (sum, entry) => sum + entry.value,
  0,
);
/** Share of relative fix cost that still sits ahead once QA signs off. */
const GAUGE_VALUE = Math.round((LATE_COST / COST_TOTAL) * 100);

/** A closed ring of `count` points, useful for radar grids. */
function ringPoints(cx: number, cy: number, r: number, count: number) {
  return Array.from({ length: count }, (_, index) => {
    const point = polarPoint(cx, cy, r, -90 + (index / count) * 360);
    return `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
  }).join(" ");
}

export function QaCharts() {
  const [ready, setReady] = useState(false);
  const [flowId, setFlowId] = useState(QA_FLOWS[0].id);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const total = useMemo(
    () => QA_CHART_CATEGORIES.reduce((sum, entry) => sum + entry.value, 0),
    [],
  );

  const costMax = useMemo(
    () => Math.max(...QA_CHART_COSTS.map((entry) => entry.value)),
    [],
  );

  const flow = QA_FLOWS.find((entry) => entry.id === flowId) ?? QA_FLOWS[0];

  const flowSteps = [
    { label: "Symptom", text: flow.symptom, tone: "is-symptom" },
    { label: "Cause", text: flow.cause, tone: "is-cause" },
    { label: "Fix", text: flow.fix, tone: "is-fix" },
    { label: "Prevention", text: flow.prevent, tone: "is-prevent" },
  ];

  return (
    <div className="qa-charts">
      {/* ---- What testing catches ------------------------------------- */}
      <section className="qa-chart-card">
        <div className="qa-chart-head">
          <h3>What testing tends to catch</h3>
          <p>Where manual checks find themselves, across a typical build.</p>
        </div>

        <div className="qa-donut-wrap">
          <svg
            viewBox="0 0 140 140"
            className="qa-donut"
            role="img"
            aria-label={`Defect mix: ${QA_CHART_CATEGORIES.map(
              (entry) => `${entry.label} ${entry.value} percent`,
            ).join(", ")}`}
          >
            <circle
              cx="70"
              cy="70"
              r={RADIUS}
              fill="none"
              stroke="#f8e2ea"
              strokeWidth="18"
            />
            {QA_CHART_CATEGORIES.map((entry, index) => {
              const offset = QA_CHART_CATEGORIES.slice(0, index).reduce(
                (sum, current) => sum + current.value,
                0,
              );
              const length = (entry.value / total) * CIRCUMFERENCE;

              return (
                <circle
                  key={entry.label}
                  cx="70"
                  cy="70"
                  r={RADIUS}
                  fill="none"
                  stroke={DONUT_COLOURS[index % DONUT_COLOURS.length]}
                  strokeWidth="18"
                  strokeDasharray={
                    ready ? `${length} ${CIRCUMFERENCE - length}` : `0 ${CIRCUMFERENCE}`
                  }
                  strokeDashoffset={-(offset / total) * CIRCUMFERENCE}
                  transform="rotate(-90 70 70)"
                  className="qa-donut-seg"
                  style={{ transitionDelay: `${index * 90}ms` }}
                />
              );
            })}
            <text x="70" y="68" textAnchor="middle" className="qa-donut-total">
              100
            </text>
            <text x="70" y="84" textAnchor="middle" className="qa-donut-sub">
              signals
            </text>
          </svg>

          <ul className="qa-legend">
            {QA_CHART_CATEGORIES.map((entry, index) => (
              <li key={entry.label}>
                <span
                  className="qa-legend-dot"
                  style={{
                    background: DONUT_COLOURS[index % DONUT_COLOURS.length],
                  }}
                  aria-hidden="true"
                />
                <span className="qa-legend-label">{entry.label}</span>
                <span className="qa-legend-value">{entry.value}%</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="qa-chart-note">{CHART_NOTE}</p>
      </section>

      {/* ---- Cost of finding late ------------------------------------- */}
      <section className="qa-chart-card">
        <div className="qa-chart-head">
          <h3>The later it is found, the more it costs</h3>
          <p>Relative cost to fix a defect, by the stage that catches it.</p>
        </div>

        <div className="qa-bars">
          {QA_CHART_COSTS.map((entry, index) => {
            const pct = Math.round((entry.value / costMax) * 100);

            return (
              <div key={entry.label} className="qa-bar-row">
                <div className="qa-bar-meta">
                  <span className="qa-bar-label">{entry.label}</span>
                  <span className="qa-bar-value">{entry.value}&times;</span>
                </div>
                <div className="qa-bar-track">
                  <span
                    className="qa-bar-fill"
                    style={{
                      width: ready ? `${pct}%` : "0%",
                      transitionDelay: `${index * 90}ms`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <p className="qa-chart-note">{CHART_NOTE}</p>
      </section>

      {/* ---- Severity mix --------------------------------------------- */}
      <section className="qa-chart-card">
        <div className="qa-chart-head">
          <h3>How findings split by severity</h3>
          <p>Most of what a tester logs is not urgent. Triage is the skill.</p>
        </div>

        <div className="qa-radial-wrap">
          <svg
            viewBox="0 0 200 200"
            className="qa-radial"
            role="img"
            aria-label={`Severity mix: ${QA_SEVERITY.map(
              (entry) => `${entry.label} ${entry.value} percent`,
            ).join(", ")}`}
          >
            {QA_SEVERITY.map((entry, index) => {
              const r = 38 + index * 21;
              const sweep = (entry.value / SEVERITY_MAX) * 260;

              return (
                <g key={entry.label}>
                  <path
                    d={arcPath(100, 100, r, -90, 170)}
                    fill="none"
                    stroke="#f8e2ea"
                    strokeWidth="13"
                    strokeLinecap="round"
                  />
                  <path
                    d={arcPath(100, 100, r, -90, -90 + sweep)}
                    fill="none"
                    stroke={DONUT_COLOURS[index % DONUT_COLOURS.length]}
                    strokeWidth="13"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={ready ? "100 100" : "0 100"}
                    className="qa-radial-arc"
                    style={{ transitionDelay: `${index * 110}ms` }}
                  />
                </g>
              );
            })}
            <text x="100" y="96" textAnchor="middle" className="qa-donut-total">
              {QA_SEVERITY.length}
            </text>
            <text x="100" y="112" textAnchor="middle" className="qa-donut-sub">
              tiers
            </text>
          </svg>

          <ul className="qa-legend">
            {QA_SEVERITY.map((entry, index) => (
              <li key={entry.label}>
                <span
                  className="qa-legend-dot"
                  style={{
                    background: DONUT_COLOURS[index % DONUT_COLOURS.length],
                  }}
                  aria-hidden="true"
                />
                <span className="qa-legend-label">{entry.label}</span>
                <span className="qa-legend-value">{entry.value}%</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="qa-chart-note">{CHART_NOTE}</p>
      </section>

      {/* ---- Testing effort radar ------------------------------------- */}
      <section className="qa-chart-card">
        <div className="qa-chart-head">
          <h3>Where testing effort goes</h3>
          <p>A healthy loop spends effort everywhere, not only on detection.</p>
        </div>

        <div className="qa-radar-wrap">
          <svg
            viewBox="0 0 240 240"
            className="qa-radar"
            role="img"
            aria-label={`Testing effort: ${QA_EFFORT.map(
              (entry) => `${entry.label} ${entry.value} percent`,
            ).join(", ")}`}
          >
            {[0.33, 0.66, 1].map((scale) => (
              <polygon
                key={scale}
                points={ringPoints(120, 120, 80 * scale, QA_EFFORT.length)}
                fill="none"
                stroke="var(--color-line)"
                strokeWidth="1"
              />
            ))}
            {QA_EFFORT.map((entry, index) => {
              const angle = -90 + (index / QA_EFFORT.length) * 360;
              const end = polarPoint(120, 120, 80, angle);
              return (
                <line
                  key={entry.label}
                  x1="120"
                  y1="120"
                  x2={end.x}
                  y2={end.y}
                  stroke="var(--color-line)"
                  strokeWidth="1"
                />
              );
            })}
            <polygon
              points={QA_EFFORT.map((entry, index) => {
                const angle = -90 + (index / QA_EFFORT.length) * 360;
                const point = polarPoint(
                  120,
                  120,
                  (entry.value / EFFORT_MAX) * 80,
                  angle,
                );
                return `${point.x.toFixed(1)},${point.y.toFixed(1)}`;
              }).join(" ")}
              className="qa-radar-shape"
            />
            {QA_EFFORT.map((entry, index) => {
              const angle = -90 + (index / QA_EFFORT.length) * 360;
              const point = polarPoint(120, 120, 96, angle);
              const anchor =
                Math.abs(point.x - 120) < 8
                  ? "middle"
                  : point.x < 120
                    ? "end"
                    : "start";

              return (
                <text
                  key={entry.label}
                  x={point.x}
                  y={point.y}
                  textAnchor={anchor}
                  dominantBaseline="middle"
                  className="qa-radar-label"
                >
                  {entry.label}
                </text>
              );
            })}
          </svg>
        </div>

        <p className="qa-chart-note">{CHART_NOTE}</p>
      </section>

      {/* ---- Cost gauge ----------------------------------------------- */}
      <section className="qa-chart-card qa-chart-card-wide">
        <div className="qa-chart-head">
          <h3>What is still ahead after QA</h3>
          <p>Share of total relative fix cost that lands in staging and production.</p>
        </div>

        <div className="qa-gauge-wrap">
          <svg
            viewBox="0 0 200 130"
            className="qa-gauge"
            role="img"
            aria-label={`${GAUGE_VALUE} percent of relative fix cost sits in staging and production`}
          >
            <path
              d={arcPath(100, 112, 76, 180, 360)}
              fill="none"
              stroke="var(--color-surface-deep)"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d={arcPath(100, 112, 76, 180, 360)}
              fill="none"
              stroke="url(#qa-gauge-ramp)"
              strokeWidth="16"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={ready ? `${GAUGE_VALUE} 100` : "0 100"}
              className="qa-gauge-arc"
            />
            <defs>
              <linearGradient id="qa-gauge-ramp" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f0a6c4" />
                <stop offset="100%" stopColor="#b3165c" />
              </linearGradient>
            </defs>

            <g
              className="qa-gauge-needle"
              style={{
                transform: `rotate(${ready ? (GAUGE_VALUE / 100) * 180 - 90 : -90}deg)`,
                transformOrigin: "100px 112px",
              }}
            >
              <line
                x1="100"
                y1="112"
                x2="100"
                y2="48"
                stroke="var(--color-brand-deep)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="100" cy="112" r="6" fill="var(--color-brand-deep)" />
            </g>

            <text x="100" y="104" textAnchor="middle" className="qa-donut-total">
              {GAUGE_VALUE}%
            </text>
            <text x="100" y="120" textAnchor="middle" className="qa-donut-sub">
              of fix cost
            </text>
          </svg>

          <div className="qa-gauge-meta">
            <p>
              <strong>{PRODUCTION.value}&times;</strong> production
            </p>
            <p>
              <strong>{EARLIEST.value}&times;</strong> design review
            </p>
            <p className="qa-gauge-ratio">
              The same defect costs {COST_RATIO}&times; more once it ships.
            </p>
          </div>
        </div>

        <p className="qa-chart-note">{CHART_NOTE}</p>
      </section>

      {/* ---- Symptom to prevention ------------------------------------ */}
      <section className="qa-chart-card qa-chart-card-wide">
        <div className="qa-chart-head">
          <h3>Follow one failure from symptom to prevention</h3>
          <p>
            Three failures every tester meets. Pick one and read the chain
            across.
          </p>
        </div>

        <div className="qa-flow-chips" role="group" aria-label="Failure flows">
          {QA_FLOWS.map((entry) => (
            <button
              key={entry.id}
              type="button"
              aria-pressed={flowId === entry.id}
              className={`qa-flow-chip${flowId === entry.id ? " is-active" : ""}`}
              onClick={() => setFlowId(entry.id)}
            >
              {entry.label}
            </button>
          ))}
        </div>

        <div className="qa-flow" aria-live="polite">
          {flowSteps.map((step, index) => (
            <div key={step.label} className={`qa-flow-card ${step.tone}`}>
              <span className="qa-flow-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="qa-flow-label">{step.label}</p>
              <p className="qa-flow-text">{step.text}</p>
            </div>
          ))}
        </div>

        <p className="qa-chart-note">{CHART_NOTE}</p>
      </section>
    </div>
  );
}

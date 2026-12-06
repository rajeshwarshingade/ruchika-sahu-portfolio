"use client";

import { useEffect, useMemo, useState } from "react";

import {
  QA_CHART_CATEGORIES,
  QA_CHART_COSTS,
  QA_FLOWS,
} from "@/data/profile";

const DONUT_COLOURS = ["#b3165c", "#d6337a", "#e86fa4", "#f0a6c4", "#f6cede"];
const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CHART_NOTE =
  "Illustrative pattern from manual testing practice, not a survey.";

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

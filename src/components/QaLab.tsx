"use client";

import { useMemo, useState, type ReactNode } from "react";

import { PROJECTS, QA_STAGES } from "@/data/profile";

import {
  Blocks,
  Check,
  ChevronLeft,
  ExternalLink,
  Eye,
  Settings,
  Sparkle,
} from "./Icons";
import { QaCharts } from "./QaCharts";
import { QaWheel } from "./QaWheel";

type Mode = "loop" | string;

function Row({
  icon,
  label,
  children,
  tone,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <div className="qa-row">
      <span className={`qa-row-icon ${tone ?? ""}`} aria-hidden="true">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="qa-row-label">{label}</p>
        <p className="qa-row-text">{children}</p>
      </div>
    </div>
  );
}

export function QaLab() {
  const [mode, setMode] = useState<Mode>("loop");
  const [stageId, setStageId] = useState(QA_STAGES[0].id);
  const [itemLabel, setItemLabel] = useState<string | null>(null);
  const [riskLabel, setRiskLabel] = useState<string | null>(null);

  const stage = useMemo(
    () => QA_STAGES.find((entry) => entry.id === stageId) ?? QA_STAGES[0],
    [stageId],
  );

  const project = useMemo(
    () => PROJECTS.find((entry) => entry.slug === mode) ?? null,
    [mode],
  );

  const item = useMemo(
    () => stage.items.find((entry) => entry.label === itemLabel) ?? null,
    [stage, itemLabel],
  );

  const risk = useMemo(() => {
    if (!project) return null;
    return (
      project.riskAreas.find((entry) => entry.label === riskLabel) ??
      project.riskAreas[0]
    );
  }, [project, riskLabel]);

  function chooseMode(next: Mode) {
    setMode(next);
    setItemLabel(null);
    setRiskLabel(null);
  }

  function chooseStage(id: string) {
    setStageId(id);
    setItemLabel(null);
  }

  const wheelSegments = project
    ? project.riskAreas.map((entry) => ({ id: entry.label, label: entry.label }))
    : QA_STAGES.map((entry) => ({ id: entry.id, label: entry.label }));

  const wheelActive = project ? risk?.label ?? "" : stageId;

  return (
    <div className="qa-lab">
      <div className="qa-tabs" role="group" aria-label="QA lab views">
        <button
          type="button"
          aria-pressed={mode === "loop"}
          className={`qa-tab${mode === "loop" ? " is-active" : ""}`}
          onClick={() => chooseMode("loop")}
        >
          The QA loop
        </button>
        {PROJECTS.map((entry) => (
          <button
            key={entry.slug}
            type="button"
            aria-pressed={mode === entry.slug}
            className={`qa-tab${mode === entry.slug ? " is-active" : ""}`}
            onClick={() => chooseMode(entry.slug)}
          >
            {entry.name}
          </button>
        ))}
      </div>

      <div className="qa-lab-grid">
        <div className="qa-wheel-panel">
          <QaWheel
            segments={wheelSegments}
            activeId={wheelActive}
            onSelect={(id) => {
              if (project) {
                setRiskLabel(id);
              } else {
                chooseStage(id);
              }
            }}
            inner={
              project
                ? undefined
                : {
                    segments: stage.items.map((entry) => ({
                      id: entry.label,
                      label: entry.label,
                    })),
                    activeId: item ? item.label : "",
                    onSelect: (id) => setItemLabel(id),
                  }
            }
            hubTop={project ? project.name : stage.label}
            hubBottom={
              project
                ? `${project.riskAreas.length} risk areas`
                : `${stage.items.length} steps`
            }
            ariaLabel={
              project
                ? `${project.name}: common failure modes`
                : "The QA loop: six testing stages"
            }
          />

          <p className="qa-wheel-hint">
            {project
              ? "Pick a wedge to see the failure mode and the check."
              : "Pick a stage, then a step inside it."}
          </p>
        </div>

        <div className="qa-detail" aria-live="polite">
          {!project && !item && (
            <article className="qa-detail-card">
              <p className="qa-detail-kicker">{stage.kicker}</p>
              <h3 className="qa-detail-title">{stage.label}</h3>
              <p className="qa-detail-summary">{stage.summary}</p>

              <p className="qa-detail-label">The steps inside</p>
              <div className="qa-step-list">
                {stage.items.map((entry, index) => (
                  <button
                    key={entry.label}
                    type="button"
                    className="qa-step-button"
                    onClick={() => setItemLabel(entry.label)}
                  >
                    <span className="qa-step-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="qa-step-name">{entry.label}</span>
                    <span aria-hidden="true" className="qa-step-arrow">
                      &rarr;
                    </span>
                  </button>
                ))}
              </div>
            </article>
          )}

          {!project && item && (
            <article className="qa-detail-card">
              <button
                type="button"
                className="qa-back"
                onClick={() => setItemLabel(null)}
              >
                <ChevronLeft size={15} weight="bold" />
                Back to {stage.label}
              </button>

              <p className="qa-detail-kicker">
                {stage.kicker} / {stage.label}
              </p>
              <h3 className="qa-detail-title">{item.label}</h3>

              <div className="qa-rows">
                <Row icon={<Eye size={16} weight="bold" />} label="Symptom">
                  {item.symptom}
                </Row>
                <Row
                  icon={<Settings size={16} weight="bold" />}
                  label="Cause"
                  tone="is-cause"
                >
                  {item.cause}
                </Row>
                <Row
                  icon={<Check size={16} weight="bold" />}
                  label="Fix"
                  tone="is-fix"
                >
                  {item.fix}
                </Row>
                <Row
                  icon={<Blocks size={16} weight="bold" />}
                  label="Prevention"
                  tone="is-prevent"
                >
                  {item.prevent}
                </Row>
              </div>
            </article>
          )}

          {project && risk && (
            <article className="qa-detail-card">
              <p className="qa-detail-kicker">{project.kind}</p>
              <h3 className="qa-detail-title">{risk.label}</h3>

              <div className="qa-rows">
                <Row icon={<Eye size={16} weight="bold" />} label="What can go wrong">
                  {risk.risk}
                </Row>
                <Row
                  icon={<Check size={16} weight="bold" />}
                  label="What I check"
                  tone="is-fix"
                >
                  {risk.check}
                </Row>
                <Row
                  icon={<Sparkle size={16} weight="bold" />}
                  label="Suggested improvement"
                  tone="is-prevent"
                >
                  {risk.improvement}
                </Row>
              </div>

              <div className="qa-detail-foot">
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="qa-link-button"
                  >
                    Open live project
                    <ExternalLink size={15} weight="bold" />
                  </a>
                ) : (
                  <span className="qa-link-button is-muted">
                    Demo on request
                    <Eye size={15} weight="bold" />
                  </span>
                )}
                <span className="qa-detail-note">
                  Failure modes tested for, not a reported bug.
                </span>
              </div>
            </article>
          )}
        </div>
      </div>

      <QaCharts />
    </div>
  );
}

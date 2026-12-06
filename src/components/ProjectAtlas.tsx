"use client";

import { useState, type KeyboardEvent } from "react";

import { PROJECTS } from "@/data/profile";

import { ExternalLink, Eye } from "./Icons";

const CX = 230;
const CY = 230;
const ORBIT = 155;

function polar(radius: number, index: number, count: number) {
  const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
  return {
    x: CX + radius * Math.cos(angle),
    y: CY + radius * Math.sin(angle),
  };
}

function initialsOf(name: string) {
  return name
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

export function ProjectAtlas() {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  const project = PROJECTS[selected];
  const activeIndex = hovered ?? selected;
  const active = PROJECTS[activeIndex];
  const rotation = -(selected * 360) / PROJECTS.length;

  function select(index: number) {
    setSelected(index);
  }

  function onKey(event: KeyboardEvent<SVGGElement>, index: number) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      select(index);
    }
  }

  return (
    <div className="atlas">
      <div className="atlas-wheel-panel">
        <svg
          viewBox="0 0 460 460"
          className="atlas-wheel"
          role="group"
          aria-label="Project atlas: six products"
        >
          <defs>
            <radialGradient id="atlas-hub" cx="50%" cy="35%" r="78%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fdf0f4" />
            </radialGradient>
          </defs>

          <g className="atlas-sway">
            <circle cx={CX} cy={CY} r={ORBIT} className="atlas-orbit-path" />

            <g
              className="atlas-orbit"
              style={{
                transform: `rotate(${rotation}deg)`,
                transformOrigin: `${CX}px ${CY}px`,
              }}
            >
              {PROJECTS.map((entry, index) => {
                const point = polar(ORBIT, index, PROJECTS.length);
                const isSelected = index === selected;
                const isHovered = index === hovered;

                return (
                  <g
                    key={entry.slug}
                    role="button"
                    tabIndex={0}
                    aria-pressed={isSelected}
                    className={`atlas-node${isSelected ? " is-active" : ""}${
                      isHovered ? " is-hovered" : ""
                    }`}
                    style={{
                      transform: `rotate(${-rotation}deg)`,
                      transformOrigin: `${point.x}px ${point.y}px`,
                    }}
                    onClick={() => select(index)}
                    onKeyDown={(event) => onKey(event, index)}
                    onPointerEnter={() => setHovered(index)}
                    onPointerLeave={() => setHovered(null)}
                    onFocus={() => setHovered(index)}
                    onBlur={() => setHovered(null)}
                  >
                    <title>{entry.name}</title>
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={33}
                      className="atlas-node-halo"
                    />
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={25}
                      className="atlas-node-body"
                    />
                    <text
                      x={point.x}
                      y={point.y + 1}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="atlas-node-text"
                      aria-hidden="true"
                    >
                      {initialsOf(entry.name)}
                    </text>
                  </g>
                );
              })}
            </g>

            <g className="atlas-hub" aria-hidden="true">
              <circle cx={CX} cy={CY} r={68} fill="url(#atlas-hub)" />
              <circle cx={CX} cy={CY} r={68} className="atlas-hub-ring" />
              <text
                x={CX}
                y={CY - 10}
                textAnchor="middle"
                className="atlas-hub-name"
              >
                {active.name}
              </text>
              <text
                x={CX}
                y={CY + 14}
                textAnchor="middle"
                className="atlas-hub-meta"
              >
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(PROJECTS.length).padStart(2, "0")} products
              </text>
            </g>
          </g>

          <path
            d="M 230 44 L 239 59 L 221 59 Z"
            className="atlas-pointer"
            aria-hidden="true"
          />
        </svg>

        <p className="atlas-hint">
          Pick a node to orbit it to the top and open the product.
        </p>
      </div>

      <article className="atlas-detail" aria-live="polite">
        <p className="atlas-kicker">{project.kind}</p>
        <h3 className="atlas-title">{project.name}</h3>
        <p className="atlas-blurb">{project.blurb}</p>

        <p className="atlas-label">Failure modes tested for</p>
        <ul className="atlas-chips">
          {project.riskAreas.slice(0, 3).map((risk) => (
            <li key={risk.label}>{risk.label}</li>
          ))}
        </ul>

        <div className="atlas-foot">
          {project.href ? (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="atlas-link"
            >
              Open live project
              <ExternalLink size={15} weight="bold" />
            </a>
          ) : (
            <span className="atlas-link is-muted">
              Demo on request
              <Eye size={15} weight="bold" />
            </span>
          )}
          <span className="atlas-note">
            Failure modes, not a reported bug.
          </span>
        </div>
      </article>
    </div>
  );
}

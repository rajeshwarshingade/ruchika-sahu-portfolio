"use client";

import { useRef, type KeyboardEvent, type PointerEvent } from "react";

export type WheelSegment = { id: string; label: string };

type InnerRing = {
  segments: WheelSegment[];
  activeId: string;
  onSelect: (id: string) => void;
};

type QaWheelProps = {
  segments: WheelSegment[];
  activeId: string;
  onSelect: (id: string) => void;
  inner?: InnerRing;
  hubTop: string;
  hubBottom: string;
  ariaLabel: string;
};

const CX = 200;
const CY = 200;
const OUTER_R = 190;
const OUTER_INNER = 132;
const INNER_R = 124;
const INNER_INNER = 80;
const OUTER_GAP = 1.6;
const INNER_GAP = 3.4;

function polar(radius: number, degrees: number) {
  const rad = (degrees * Math.PI) / 180;
  return {
    x: CX + radius * Math.sin(rad),
    y: CY - radius * Math.cos(rad),
  };
}

/** An annulus wedge, drawn clockwise from 12 o'clock. */
function wedgePath(
  index: number,
  count: number,
  outerRadius: number,
  innerRadius: number,
  gap: number,
) {
  const step = 360 / count;
  const start = index * step + gap / 2;
  const end = (index + 1) * step - gap / 2;
  const large = end - start > 180 ? 1 : 0;
  const a = polar(outerRadius, start);
  const b = polar(outerRadius, end);
  const c = polar(innerRadius, end);
  const d = polar(innerRadius, start);

  return [
    `M ${a.x.toFixed(2)} ${a.y.toFixed(2)}`,
    `A ${outerRadius} ${outerRadius} 0 ${large} 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`,
    `L ${c.x.toFixed(2)} ${c.y.toFixed(2)}`,
    `A ${innerRadius} ${innerRadius} 0 ${large} 0 ${d.x.toFixed(2)} ${d.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

/** Split a long label into at most two lines without breaking a word. */
function splitLabel(label: string) {
  if (label.length <= 13) return [label];

  const words = label.split(" ");
  if (words.length === 1) return [label];

  let best = 1;
  let bestDelta = Infinity;
  for (let i = 1; i < words.length; i += 1) {
    const left = words.slice(0, i).join(" ").length;
    const right = words.slice(i).join(" ").length;
    const delta = Math.abs(left - right);
    if (delta < bestDelta) {
      best = i;
      bestDelta = delta;
    }
  }

  return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

function WheelLabel({
  label,
  x,
  y,
  className,
}: {
  label: string;
  x: number;
  y: number;
  className?: string;
}) {
  const lines = splitLabel(label);

  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      dominantBaseline="middle"
      className={className}
    >
      {lines.map((line, i) => (
        <tspan
          key={`${line}-${i}`}
          x={x}
          dy={lines.length > 1 ? (i === 0 ? "-0.58em" : "1.16em") : "0"}
        >
          {line}
          {i === lines.length - 1 ? "" : " "}
        </tspan>
      ))}
    </text>
  );
}

function segmentHandlers(onSelect: () => void) {
  return {
    onClick: onSelect,
    onKeyDown: (event: KeyboardEvent<SVGGElement>) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        onSelect();
      }
    },
  };
}

const TICKS = Array.from({ length: 48 }, (_, i) => i * 7.5);

export function QaWheel({
  segments,
  activeId,
  onSelect,
  inner,
  hubTop,
  hubBottom,
  ariaLabel,
}: QaWheelProps) {
  const tiltRef = useRef<HTMLDivElement>(null);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;

    el.style.setProperty("--tilt-x", `${(py * -5).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${(px * 8).toFixed(2)}deg`);
    el.style.setProperty("--glow-x", `${((px + 0.5) * 100).toFixed(1)}%`);
    el.style.setProperty("--glow-y", `${((py + 0.5) * 100).toFixed(1)}%`);
  }

  function resetTilt() {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <div
      ref={tiltRef}
      className="qa-wheel-wrap"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="qa-wheel-tilt">
        <svg
          viewBox="0 0 400 400"
          role="group"
          aria-label={ariaLabel}
          className="qa-wheel"
        >
          <defs>
            <radialGradient id="qa-hub-fill" cx="50%" cy="35%" r="80%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fdf0f4" />
            </radialGradient>
            <filter id="qa-seg-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="3"
                floodColor="#841043"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          {/* Decorative bezel: ticks that drift and speed up on hover. */}
          <g className="qa-wheel-ticks" aria-hidden="true">
            {TICKS.map((deg) => {
              const a = polar(198, deg);
              const b = polar(204, deg);
              return (
                <line
                  key={deg}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="currentColor"
                  strokeWidth={deg % 30 === 0 ? 1.8 : 0.8}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* Top pointer. */}
          <path
            d="M 200 6 L 211 24 L 189 24 Z"
            className="qa-wheel-pointer"
            aria-hidden="true"
          />

          {segments.map((segment, i) => {
            const active = segment.id === activeId;
            const mid = ((i + 0.5) * 360) / segments.length;
            const label = polar((OUTER_R + OUTER_INNER) / 2 + 2, mid);

            return (
              <g
                key={segment.id}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                className={`qa-wheel-seg${active ? " is-active" : ""}`}
                {...segmentHandlers(() => onSelect(segment.id))}
              >
                <path
                  d={wedgePath(i, segments.length, OUTER_R, OUTER_INNER, OUTER_GAP)}
                  className="qa-wheel-seg-path"
                  filter={active ? "url(#qa-seg-shadow)" : undefined}
                />
                <WheelLabel
                  label={segment.label}
                  x={label.x}
                  y={label.y}
                  className="qa-wheel-label"
                />
              </g>
            );
          })}

          {inner && (
            <g
              key={inner.segments.map((s) => s.id).join("-")}
              className="qa-wheel-inner"
            >
              {inner.segments.map((segment, i) => {
                const active = segment.id === inner.activeId;
                const mid = ((i + 0.5) * 360) / inner.segments.length;
                const label = polar((INNER_R + INNER_INNER) / 2 + 1, mid);

                return (
                  <g
                    key={segment.id}
                    role="button"
                    tabIndex={0}
                    aria-pressed={active}
                    className={`qa-wheel-step${active ? " is-active" : ""}`}
                    {...segmentHandlers(() => inner.onSelect(segment.id))}
                  >
                    <path
                      d={wedgePath(
                        i,
                        inner.segments.length,
                        INNER_R,
                        INNER_INNER,
                        INNER_GAP,
                      )}
                      className="qa-wheel-step-path"
                    />
                    <WheelLabel
                      label={segment.label}
                      x={label.x}
                      y={label.y}
                      className="qa-wheel-step-label"
                    />
                  </g>
                );
              })}
            </g>
          )}

          <g className="qa-wheel-hub" aria-hidden="true">
            <circle cx={CX} cy={CY} r={inner ? 72 : 96} fill="url(#qa-hub-fill)" />
            <circle
              cx={CX}
              cy={CY}
              r={inner ? 72 : 96}
              fill="none"
              className="qa-wheel-hub-ring"
            />
            <text
              x={CX}
              y={CY - (inner ? 8 : 4)}
              textAnchor="middle"
              className="qa-wheel-hub-top"
            >
              {hubTop}
            </text>
            <text
              x={CX}
              y={CY + (inner ? 18 : 24)}
              textAnchor="middle"
              className="qa-wheel-hub-bottom"
            >
              {hubBottom}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}

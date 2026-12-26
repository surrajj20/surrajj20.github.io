"use client";

import { useState } from "react";
import { languageBreakdown } from "@/lib/github";

const SIZE = 160;
const STROKE = 24;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 2;

// Colour belongs to the language, not to its rank.
const COLOR_SLOTS = { JavaScript: 1, HTML: 2, Dart: 3, CSS: 4, TypeScript: 5 };
export const colorOf = (name) =>
  COLOR_SLOTS[name] ? `var(--series-${COLOR_SLOTS[name]})` : "var(--color-text-muted)";

/** Donut of repositories by language. Picking a language filters the repository cards. */
export default function LanguageChart({ repos, picked, onPick }) {
  const [hovered, setHovered] = useState(null);
  const languages = languageBreakdown(repos);
  const total = languages.reduce((sum, { count }) => sum + count, 0);
  const slices = languages.map((item, index) => ({
    ...item,
    length: (item.count / total) * CIRCUMFERENCE,
    offset:
      (languages.slice(0, index).reduce((sum, { count }) => sum + count, 0) / total) * CIRCUMFERENCE,
  }));
  const focused = hovered ?? picked;
  const active = languages.find(({ name }) => name === focused);

  return (
    <div className="language-chart" onPointerLeave={() => setHovered(null)}>
      <div className="language-donut">
        {/* The buttons beside the donut do the same job for keyboards and screen readers. */}
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
          <g transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}>
            {slices.map(({ name, length, offset }) => (
              <circle
                key={name}
                cx={SIZE / 2}
                cy={SIZE / 2}
                r={RADIUS}
                fill="none"
                strokeWidth={focused === name ? STROKE + 6 : STROKE}
                strokeDasharray={`${Math.max(length - GAP, 1)} ${CIRCUMFERENCE}`}
                strokeDashoffset={-offset}
                style={{ stroke: colorOf(name), opacity: focused && focused !== name ? 0.3 : 1 }}
                onPointerEnter={() => setHovered(name)}
                onClick={() => onPick(name)}
              />
            ))}
          </g>
        </svg>
        <p className="language-total">
          <strong>{active ? `${Math.round((active.count / total) * 100)}%` : total}</strong>
          <span>{active ? active.name : "repositories"}</span>
        </p>
      </div>
      <ul className="language-legend" aria-label="Filter repositories by main language">
        {languages.map(({ name, count }) => (
          <li key={name}>
            <button
              type="button"
              aria-pressed={name === picked}
              onClick={() => onPick(name)}
              onPointerEnter={() => setHovered(name)}
            >
              <span className="language-dot" style={{ background: colorOf(name) }} aria-hidden="true" />
              {name}
              <strong>{count}</strong>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

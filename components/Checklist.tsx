"use client";

import { useState } from "react";
import type { Requirement } from "@/lib/types";

/**
 * Interactive requirements checklist. State is local and ephemeral —
 * the value is the satisfying tick-off while gathering papers.
 */
export function Checklist({ requirements }: { requirements: Requirement[] }) {
  const [checked, setChecked] = useState<Set<number>>(new Set());

  const required = requirements.filter((r) => r.required).length;
  const done = checked.size;
  const pct = required > 0 ? Math.min((done / required) * 100, 100) : 0;

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <div>
      <div className="mb-4 flex items-center gap-3">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={done}
          aria-valuemin={0}
          aria-valuemax={required}
          aria-label="Progreso de requisitos"
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              pct >= 100 ? "bg-success" : "bg-primary"
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <span className="tabular text-sm font-semibold text-ink-soft">
          {done}/{required}
        </span>
      </div>

      <ul className="flex flex-col">
        {requirements.map((req, i) => {
          const isChecked = checked.has(i);
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => toggle(i)}
                aria-pressed={isChecked}
                className="flex min-h-11 w-full items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors hover:bg-paper active:bg-primary-soft"
              >
                <span
                  aria-hidden="true"
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                    isChecked
                      ? "border-success bg-success text-white"
                      : "border-ink-faint bg-surface"
                  }`}
                >
                  {isChecked && (
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none">
                      <path
                        d="M3 8.5 6.5 12 13 4.5"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="flex-1">
                  <span
                    className={`block text-base leading-6 ${
                      isChecked ? "text-ink-faint line-through" : "text-ink"
                    }`}
                  >
                    {req.item}
                    {req.required && (
                      <span className="text-accent" aria-label="obligatorio">
                        {" "}
                        *
                      </span>
                    )}
                  </span>
                  {req.detail && (
                    <span className="mt-0.5 block text-sm leading-5 text-ink-soft">
                      {req.detail}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

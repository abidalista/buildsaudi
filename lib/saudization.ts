// Saudization figures recomputed 6 Dec 2026 with the org-id company matcher.
// Source of truth: saudization-decider docs/company-figures.md (commit c9bf08b).
// Every earlier figure was produced by a slug-only matcher that dropped real
// employees, so nothing here was carried forward from a previous run.
//
// A figure is Saudi / (Saudi + not) over the people visible on LinkedIn. The low/high
// band counts the undecided middle as all not, then all Saudi. A company with fewer
// than three people has no publishable percentage and is marked too-few-samples.

import statistics from "@/data/company-statistics.json"

export type Saudization =
  | { kind: "figure"; pct: number; low: number; high: number; n: number }
  | { kind: "too-few-samples"; n: number }
  | { kind: "no-figure" }

type StatisticsRow = (typeof statistics.companies)[number]

export const companyStatistics = statistics

/**
 * Derived from data/company-statistics.json so there is exactly one place the
 * numbers live. A row with no published percentage never yields a `figure`.
 */
export const saudization: Record<string, Saudization> = Object.fromEntries(
  (statistics.companies as StatisticsRow[]).map((row): [string, Saudization] => {
    if (row.published && row.percent !== null && row.rangeLow !== null && row.rangeHigh !== null) {
      return [row.slug, { kind: "figure", pct: row.percent, low: row.rangeLow, high: row.rangeHigh, n: row.peopleCounted }]
    }
    if (row.peopleCounted > 0) return [row.slug, { kind: "too-few-samples", n: row.peopleCounted }]
    return [row.slug, { kind: "no-figure" }]
  }),
)

export function getSaudization(slug: string): Saudization | undefined {
  return saudization[slug]
}

/** "63.3%" — one decimal, trailing .0 dropped, to match how the figures are published. */
export function formatPct(value: number): string {
  const fixed = value.toFixed(1)
  return `${fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed}%`
}

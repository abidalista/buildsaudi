// Saudization figures from the full-roster company aggregates.
// Source of truth: data/company-statistics.json.
//
// A figure is Saudi / (Saudi + not) over the counted roster. Review is excluded
// from the ratio. The low/high band counts review as all not, then all Saudi.
// A company with fewer than three decided people has no publishable percentage
// and is marked too-few-samples.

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

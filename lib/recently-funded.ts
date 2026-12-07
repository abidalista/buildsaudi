const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

/**
 * Same rule as the company-card "Recently Funded" badge:
 * last_round_date is "Mon YYYY" and the round is within 12 UTC months.
 * Year-only dates (e.g. "2025") do not qualify.
 */
export function isRecentlyFunded(lastRoundDate: string | undefined, now = new Date()): boolean {
  if (!lastRoundDate) return false
  const parts = lastRoundDate.split(" ")
  if (parts.length !== 2) return false
  const month = MONTHS.indexOf(parts[0])
  const year = parseInt(parts[1])
  if (month === -1 || isNaN(year)) return false
  // UTC so server/client agree (avoids React #418 hydration mismatch)
  const monthsAgo = now.getUTCFullYear() * 12 + now.getUTCMonth() - (year * 12 + month)
  return monthsAgo <= 12
}

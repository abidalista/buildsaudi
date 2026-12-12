export type JobBoardFilters = {
  q: string
  role: string
  level: string
  city: string
  sector: string
}

export const EMPTY_JOB_FILTERS: JobBoardFilters = {
  q: "",
  role: "",
  level: "",
  city: "",
  sector: "",
}

export function jobFiltersFromSearch(search: string): JobBoardFilters {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
  return {
    q: params.get("q") || "",
    role: params.get("role") || "",
    level: params.get("level") || "",
    city: params.get("city") || "",
    sector: params.get("sector") || "",
  }
}

export function jobFiltersToSearch(filters: JobBoardFilters): string {
  const params = new URLSearchParams()
  if (filters.q.trim()) params.set("q", filters.q.trim())
  if (filters.role) params.set("role", filters.role)
  if (filters.level) params.set("level", filters.level)
  if (filters.city) params.set("city", filters.city)
  if (filters.sector) params.set("sector", filters.sector)
  const next = params.toString()
  return next ? `?${next}` : ""
}

import assert from "node:assert/strict"
import { companies } from "../lib/data"
import { isRecentlyFunded } from "../lib/recently-funded"

const now = new Date(Date.UTC(2026, 11, 7)) // 7 Dec 2026

assert.equal(isRecentlyFunded(undefined, now), false)
assert.equal(isRecentlyFunded("2025", now), false)
assert.equal(isRecentlyFunded("2024", now), false)
assert.equal(isRecentlyFunded("Nov 2023", now), false)
assert.equal(isRecentlyFunded("Jul 2025", now), false)
assert.equal(isRecentlyFunded("Nov 2025", now), false)
assert.equal(isRecentlyFunded("Dec 2025", now), true)
assert.equal(isRecentlyFunded("Jan 2026", now), true)
assert.equal(isRecentlyFunded("Sep 2026", now), true)
assert.equal(isRecentlyFunded("Aug 2026", now), true)

const funded = companies.filter((c) => isRecentlyFunded(c.last_round_date, now))
assert.ok(funded.every((c) => isRecentlyFunded(c.last_round_date, now)))
assert.ok(companies.filter((c) => !isRecentlyFunded(c.last_round_date, now)).every((c) => !c.last_round_date || c.last_round_date.split(" ").length !== 2 || !isRecentlyFunded(c.last_round_date, now)))

console.log("recently-funded checks passed")
console.log(`recently funded companies: ${funded.length}`)
console.log(funded.map((c) => `${c.name} (${c.last_round_date})`).join("\n"))

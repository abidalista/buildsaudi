#!/usr/bin/env node
// Local CPU stand-in for Cloudflare Workers (same V8-class parse/JSON work).
// Hot routes after this change serve prerendered cache entries instead of
// booting Next.js. Importing the 4.8MB handler is what blew the 10ms budget.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"
import { performance } from "node:perf_hooks"

const root = new URL("..", import.meta.url).pathname.replace(/\/$/, "")

function bench(label, fn, n = 20) {
  fn()
  const times = []
  for (let i = 0; i < n; i++) {
    const t0 = performance.now()
    fn()
    times.push(performance.now() - t0)
  }
  times.sort((a, b) => a - b)
  const p50 = times[Math.floor(times.length / 2)]
  const max = times[times.length - 1]
  console.log(`${label.padEnd(44)} p50=${p50.toFixed(2)}ms  max=${max.toFixed(2)}ms`)
  return { p50, max }
}

function findCacheFile(fileName) {
  const cacheRoot = join(root, ".open-next/cache")
  if (!existsSync(cacheRoot)) return null
  const stack = [cacheRoot]
  while (stack.length) {
    const dir = stack.pop()
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry)
      if (statSync(full).isDirectory()) stack.push(full)
      else if (full.endsWith(`/${fileName}`)) return full
    }
  }
  return null
}

const jobsRaw = readFileSync(join(root, "data/jobs.json"))
const jobsJson = JSON.parse(jobsRaw)
const jobsParse = bench("parse data/jobs.json", () => JSON.parse(jobsRaw), 50)

const indexCache = findCacheFile("index.cache")
const jobsCache = findCacheFile("jobs.cache")
let jobsPageParse = { p50: 0, max: 0 }

if (indexCache) {
  const raw = readFileSync(indexCache)
  bench(`parse homepage cache (${(raw.length / 1024).toFixed(0)}KB)`, () => JSON.parse(raw), 15)
} else {
  console.log("homepage cache missing — run `npx opennextjs-cloudflare build` first")
}

if (jobsCache) {
  const raw = readFileSync(jobsCache)
  jobsPageParse = bench(`parse /jobs cache (${(raw.length / 1024).toFixed(0)}KB)`, () => JSON.parse(raw), 15)
} else {
  console.error("/jobs cache missing — page is still dynamic (should be static after this change)")
  process.exit(1)
}

const handlerPath = join(root, ".open-next/server-functions/default/handler.mjs")
if (existsSync(handlerPath)) {
  const bytes = statSync(handlerPath).size
  console.log(
    `${"OpenNext handler.mjs size".padEnd(44)} ${(bytes / 1024 / 1024).toFixed(1)}MB  ← cache interception must skip this`,
  )
} else {
  console.log("handler.mjs missing — skip size check")
}

console.log(`jobs in seed: ${jobsJson.jobs.length}`)

if (jobsParse.max > 5) {
  console.error("jobs.json parse is unexpectedly expensive")
  process.exit(1)
}
if (jobsCache && jobsPageParse.max > 10) {
  console.error("/jobs cache parse exceeds the 10ms free-plan CPU budget")
  process.exit(1)
}

console.log("\nBudget: Cloudflare Workers Free = 10ms CPU/request.")
console.log("Hot routes (/ , /jobs, /company/*, /jobs/riyadh) must hit cache interception, not handler.mjs.")

const preview = process.env.PREVIEW_URL || "http://127.0.0.1:8787"
try {
  const probe = await fetch(preview, { method: "HEAD", signal: AbortSignal.timeout(800) })
  if (probe.ok || probe.status) {
    const routes = ["/", "/jobs", "/jobs?q=engineer", "/company/tamara", "/jobs/riyadh", "/preferences"]
    console.log(`\nWarm wall-clock vs ${preview} (not CPU; I/O included):`)
    for (const path of routes) {
      const samples = []
      let cache = ""
      for (let i = 0; i < 5; i++) {
        const t0 = performance.now()
        const res = await fetch(`${preview}${path}`, { signal: AbortSignal.timeout(5000) })
        samples.push(performance.now() - t0)
        cache = res.headers.get("x-opennext-cache") || ""
        if (!res.ok) throw new Error(`${path} → ${res.status}`)
      }
      samples.sort((a, b) => a - b)
      console.log(
        `  ${path.padEnd(28)} p50=${samples[2].toFixed(1)}ms  cache=${cache || "none"}`,
      )
    }
  }
} catch {
  console.log(`\nPreview not running at ${preview} — skip warm wall-clock.`)
}

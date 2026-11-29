import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"

const root = join(import.meta.dirname, "..")
const wrangler = readFileSync(join(root, "wrangler.jsonc"), "utf8")
const openNext = readFileSync(join(root, "open-next.config.ts"), "utf8")
const worker = readFileSync(join(root, "cloudflare/worker.js"), "utf8")
const jobsPage = readFileSync(join(root, "app/jobs/page.tsx"), "utf8")
const prefsPage = readFileSync(join(root, "app/preferences/page.tsx"), "utf8")
const companyPage = readFileSync(join(root, "app/company/[slug]/page.tsx"), "utf8")

assert.match(wrangler, /"main":\s*"cloudflare\/worker\.js"/)
assert.match(openNext, /staticAssetsIncrementalCache/)
assert.match(openNext, /enableCacheInterception:\s*true/)
assert.match(worker, /isIngestPath/)
assert.match(worker, /eu\.i\.posthog\.com/)
assert.match(worker, /eu-assets\.i\.posthog\.com/)
assert.match(worker, /POSTHOG_ASSETS\}?\$\{rest\}/)
assert.doesNotMatch(worker, /rest\.slice\(/)
assert.doesNotMatch(worker, /process\.env\./)
assert.match(jobsPage, /export const dynamic = "force-static"/)
assert.match(prefsPage, /export const dynamic = "force-static"/)
assert.match(companyPage, /export const dynamicParams = false/)

console.log("worker cpu guards passed")

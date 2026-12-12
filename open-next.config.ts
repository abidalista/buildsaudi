import { defineCloudflareConfig } from "@opennextjs/cloudflare"
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache"

// Read-only Static Assets cache + interception: prerendered HTML is served
// without booting the Next.js server. No R2 / KV / Durable Objects, so this
// stays on the Workers Free plan. API routes remain dynamic.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
})

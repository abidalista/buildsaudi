import opennext from "../.open-next/worker.js"

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "../.open-next/worker.js"

const POSTHOG_API = "https://eu.i.posthog.com"
const POSTHOG_ASSETS = "https://eu-assets.i.posthog.com"

function isIngestPath(pathname) {
  return pathname === "/ingest" || pathname.startsWith("/ingest/")
}

function ingestTarget(url) {
  const rest = url.pathname.slice("/ingest".length) || "/"
  if (rest === "/static" || rest.startsWith("/static/")) {
    // /ingest/static/* → https://eu-assets.i.posthog.com/static/*
    return `${POSTHOG_ASSETS}${rest}${url.search}`
  }
  return `${POSTHOG_API}${rest}${url.search}`
}

async function proxyIngest(request) {
  const target = ingestTarget(new URL(request.url))
  const headers = new Headers(request.headers)
  headers.delete("host")
  const init = {
    method: request.method,
    headers,
    redirect: "follow",
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = request.body
    init.duplex = "half"
  }
  return fetch(target, init)
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    if (isIngestPath(url.pathname)) {
      try {
        return await proxyIngest(request)
      } catch {
        return new Response("bad gateway", { status: 502 })
      }
    }
    const worker = opennext?.default ?? opennext
    return worker.fetch(request, env, ctx)
  },
}

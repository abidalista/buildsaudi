import type { MetadataRoute } from "next"
import { companies, jobsScrapedAt } from "@/lib/data"
import { cities, sectors, stages } from "@/lib/seo"
import { getAllJobHubs } from "@/lib/job-hubs"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://buildsaudi.co"
  const lastModified = jobsScrapedAt ? new Date(jobsScrapedAt) : undefined

  const staticPages = [
    { url: base, lastModified, changeFrequency: "daily" as const, priority: 1 },
    { url: `${base}/about`, lastModified, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/faq`, lastModified, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/jobs`, lastModified, changeFrequency: "daily" as const, priority: 0.9 },
    { url: `${base}/preferences`, lastModified, changeFrequency: "monthly" as const, priority: 0.4 },
    { url: `${base}/guides/best-saudi-startup-job-sites`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 },
    { url: `${base}/submit`, lastModified, changeFrequency: "monthly" as const, priority: 0.5 },
    { url: `${base}/privacy`, lastModified, changeFrequency: "yearly" as const, priority: 0.2 },
    { url: `${base}/terms`, lastModified, changeFrequency: "yearly" as const, priority: 0.2 },
  ]

  const companyPages = companies.map((c) => ({
    url: `${base}/company/${c.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }))

  const cityPages = cities.map((c) => ({
    url: `${base}/jobs/${c.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  const sectorPages = sectors.map((s) => ({
    url: `${base}/jobs/sector/${s.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }))

  const stagePages = stages.map((s) => ({
    url: `${base}/jobs/stage/${s.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }))

  const jobHubPages = getAllJobHubs().map((hub) => ({
    url: `${base}${hub.path}`,
    lastModified,
    changeFrequency: "daily" as const,
    priority: 0.8,
  }))

  return [...staticPages, ...companyPages, ...cityPages, ...sectorPages, ...stagePages, ...jobHubPages]
}

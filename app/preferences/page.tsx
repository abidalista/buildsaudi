import type { Metadata } from "next"
import { MARKETING_COMPANY_COUNT_LABEL, MARKETING_COMPANY_COUNT_LABEL_AR } from "@/lib/marketing"
import { PreferencesForm } from "@/components/preferences-form"

const site = "https://buildsaudi.co"

export const metadata: Metadata = {
  title: `تفضيلات الوظائف | BuildSaudi`,
  description: `حدّد تخصصك ومدينتك وقطاعك. نشرة الاثنين تجيب الوظائف اللي تطابق اختيارك من ${MARKETING_COMPANY_COUNT_LABEL_AR} شركة سعودية.`,
  alternates: { canonical: `${site}/preferences` },
  openGraph: {
    title: "تفضيلات الوظائف | BuildSaudi",
    description: `Job alert preferences for ${MARKETING_COMPANY_COUNT_LABEL} Saudi startups.`,
    url: `${site}/preferences`,
  },
}

// Email/token stay on the query string and are read client-side so this page
// can be prerendered. Awaiting searchParams would make it dynamic SSR.
export const dynamic = "force-static"

export default function PreferencesPage() {
  return <PreferencesForm initialEmail="" />
}

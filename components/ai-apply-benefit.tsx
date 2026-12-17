"use client"

import posthog from "posthog-js"
import { strings, type Lang } from "@/lib/i18n"
import { aiApplyHref } from "@/lib/ai-apply"
import { useResolvedLang } from "@/lib/use-page-lang"
import { cn } from "@/lib/utils"

const variantClass = {
  primary:
    "inline-flex items-center justify-center rounded bg-[#06634D] px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#044D3B] transition-colors whitespace-nowrap",
  accent:
    "inline-flex items-center rounded bg-[#FFBA0A] px-2.5 py-1 text-xs font-bold text-[#111827] hover:bg-[#FFD060] transition-colors whitespace-nowrap",
}

export function AiApplyBenefit({
  placement,
  lang,
  className = "",
  variant = "primary",
}: {
  placement: string
  lang?: Lang
  className?: string
  variant?: keyof typeof variantClass
}) {
  const resolved = useResolvedLang(lang)
  const t = strings[resolved]
  return (
    <a
      href={aiApplyHref(placement, resolved)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => posthog.capture("ai_apply_clicked", { placement })}
      className={cn(variantClass[variant], className)}
    >
      {t.aiApplyCta}
    </a>
  )
}

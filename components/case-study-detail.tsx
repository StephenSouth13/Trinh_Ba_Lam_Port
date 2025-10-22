"use client"

import { ArrowLeft, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import type { CaseStudy } from "@/lib/case-studies-data"
import type { JSX } from "react" // Import JSX to declare HeadingTag

interface CaseStudyDetailProps {
  caseStudy: CaseStudy
}

export function CaseStudyDetail({ caseStudy }: CaseStudyDetailProps) {
  const { language } = useLanguage()
  const title = language === "en" ? caseStudy.titleEn : caseStudy.titleVi
  const description = language === "en" ? caseStudy.descriptionEn : caseStudy.descriptionVi
  const content = language === "en" ? caseStudy.contentEn : caseStudy.contentVi
  const category = language === "en" ? caseStudy.category : caseStudy.categoryVi
  const metrics = language === "en" ? caseStudy.metrics : caseStudy.metricsVi
  const results = language === "en" ? caseStudy.results : caseStudy.resultsVi

  return (
    <article className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 border-b border-border">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/case-studies"
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{language === "en" ? "Back to Case Studies" : "Quay lại Trường hợp Nghiên cứu"}</span>
          </Link>
        </div>
      </div>

      {/* Hero section */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 border-b border-border">
        <div className="mx-auto max-w-5xl">
          {/* Category badge */}
          <div className="mb-4">
            <Badge variant="secondary">{category}</Badge>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">{title}</h1>

          {/* Description */}
          <p className="text-lg text-muted-foreground mb-8">{description}</p>

          {/* Metrics */}
          <div className="text-sm text-muted-foreground">{metrics}</div>
        </div>
      </div>

      {/* Featured image */}
      <div className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="relative h-96 rounded-lg overflow-hidden bg-muted">
            <img src={caseStudy.image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Key results */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 bg-card/50">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            {language === "en" ? "Key Results" : "Kết quả Chính"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {results.map((result, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 rounded-lg border border-border bg-background">
                <TrendingUp className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <p className="font-semibold text-foreground">{result}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="text-foreground space-y-6 leading-relaxed">
            {content.split("\n\n").map((paragraph, idx) => {
              if (paragraph.startsWith("#")) {
                const level = paragraph.match(/^#+/)?.[0].length || 1
                const text = paragraph.replace(/^#+\s/, "")
                const HeadingTag = `h${Math.min(level + 1, 6)}` as keyof JSX.IntrinsicElements
                return (
                  <HeadingTag key={idx} className={`font-bold text-foreground mt-8 mb-4`}>
                    {text}
                  </HeadingTag>
                )
              }
              if (paragraph.startsWith("-")) {
                return (
                  <ul key={idx} className="list-disc list-inside space-y-2 text-muted-foreground">
                    {paragraph.split("\n").map((item, i) => (
                      <li key={i} className="ml-4">
                        {item.replace(/^-\s/, "")}
                      </li>
                    ))}
                  </ul>
                )
              }
              if (paragraph.match(/^\d+\./)) {
                return (
                  <ol key={idx} className="list-decimal list-inside space-y-2 text-muted-foreground">
                    {paragraph.split("\n").map((item, i) => (
                      <li key={i} className="ml-4">
                        {item.replace(/^\d+\.\s/, "")}
                      </li>
                    ))}
                  </ol>
                )
              }
              return (
                <p key={idx} className="text-muted-foreground">
                  {paragraph}
                </p>
              )
            })}
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 border-t border-border bg-card/50">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">
            {language === "en" ? "Interested in similar results?" : "Quan tâm đến kết quả tương tự?"}
          </h2>
          <p className="text-muted-foreground mb-6">
            {language === "en"
              ? "Let's discuss how I can help your business achieve similar growth."
              : "Hãy thảo luận cách tôi có thể giúp doanh nghiệp của bạn đạt được tăng trưởng tương tự."}
          </p>
          <Link href="/contact">
            <Button size="lg">{language === "en" ? "Get in Touch" : "Liên hệ Ngay"}</Button>
          </Link>
        </div>
      </div>
    </article>
  )
}

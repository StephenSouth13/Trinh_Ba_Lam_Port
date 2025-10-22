"use client"

import { Navigation } from "@/components/navigation"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { CaseStudyDetail } from "@/components/case-study-detail"
import { caseStudiesData } from "@/lib/case-studies-data"
import { notFound } from "next/navigation"

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudiesData.find((cs) => cs.slug === params.slug)

  if (!caseStudy) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <CaseStudyDetail caseStudy={caseStudy} />
      </div>
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

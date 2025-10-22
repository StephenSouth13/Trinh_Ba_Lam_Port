"use client"

import { Navigation } from "@/components/navigation"
import { CaseStudiesGrid } from "@/components/case-studies-grid"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"

export default function CaseStudiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <CaseStudiesGrid />
      </div>
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

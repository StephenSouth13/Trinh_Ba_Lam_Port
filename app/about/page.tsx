"use client"

import { Navigation } from "@/components/navigation"
import { AboutSection } from "@/components/about-section"
import { ExperienceSection } from "@/components/experience-section"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <AboutSection />
        <ExperienceSection />
      </div>
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

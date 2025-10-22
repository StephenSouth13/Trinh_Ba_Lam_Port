"use client"

import { Navigation } from "@/components/navigation"
import { Hero3D } from "@/components/hero-3d"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { FeaturedCaseStudies } from "@/components/featured-case-studies"
import { FeaturedBlog } from "@/components/featured-blog"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <Hero3D />
      <FeaturedCaseStudies />
      <FeaturedBlog />
      <ContactSection />
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

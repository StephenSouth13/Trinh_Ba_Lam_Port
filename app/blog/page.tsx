"use client"

import { Navigation } from "@/components/navigation"
import { BlogSection } from "@/components/blog-section"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <BlogSection />
      </div>
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

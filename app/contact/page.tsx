"use client"

import { Navigation } from "@/components/navigation"
import { ContactForm } from "@/components/contact-form"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <ContactForm />
      </div>
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

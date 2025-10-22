"use client"

import { Navigation } from "@/components/navigation"
import { FloatingChat } from "@/components/floating-chat"
import { Footer } from "@/components/footer"
import { BackToTop } from "@/components/back-to-top"
import { BlogPostDetail } from "@/components/blog-post-detail"
import { blogPosts } from "@/lib/blog-data"
import { notFound } from "next/navigation"

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20">
        <BlogPostDetail post={post} />
      </div>
      <Footer />
      <FloatingChat />
      <BackToTop />
    </main>
  )
}

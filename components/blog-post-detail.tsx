"use client"

import { ArrowLeft, Calendar, User, Clock, Share2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import type { BlogPost } from "@/lib/blog-data"
import type { JSX } from "react"

interface BlogPostDetailProps {
  post: BlogPost
}

export function BlogPostDetail({ post }: BlogPostDetailProps) {
  const { language } = useLanguage()
  const title = language === "en" ? post.titleEn : post.titleVi
  const content = language === "en" ? post.contentEn : post.contentVi
  const category = language === "en" ? post.category : post.categoryVi

  return (
    <article className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="px-4 sm:px-6 lg:px-8 py-6 border-b border-border">
        <div className="mx-auto max-w-4xl">
          <Link href="/blog" className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors">
            <ArrowLeft className="h-4 w-4" />
            <span>{language === "en" ? "Back to Blog" : "Quay lại Blog"}</span>
          </Link>
        </div>
      </div>

      {/* Hero section */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 border-b border-border">
        <div className="mx-auto max-w-4xl">
          {/* Category badge */}
          <div className="mb-4">
            <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary text-primary-foreground">
              {category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6 text-balance">{title}</h1>

          {/* Meta information */}
          <div className="flex flex-wrap gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured image */}
      <div className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="relative h-96 rounded-lg overflow-hidden bg-muted">
            <img src={post.image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 sm:px-6 lg:px-8 py-12">
        <div className="mx-auto max-w-4xl">
          <div className="prose prose-invert max-w-none dark:prose-invert">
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
      </div>

      {/* Share section */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center gap-4">
            <span className="text-foreground font-semibold">{language === "en" ? "Share:" : "Chia sẻ:"}</span>
            <Button size="sm" variant="outline" className="gap-2 bg-transparent">
              <Share2 className="h-4 w-4" />
              {language === "en" ? "Share Article" : "Chia sẻ Bài viết"}
            </Button>
          </div>
        </div>
      </div>

      {/* Related posts */}
      <div className="px-4 sm:px-6 lg:px-8 py-12 bg-card/50">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            {language === "en" ? "More Articles" : "Bài viết Khác"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Related posts would go here */}
            <p className="text-muted-foreground">
              {language === "en" ? "More articles coming soon" : "Thêm bài viết sắp tới"}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

"use client"

import { ArrowRight, Calendar, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/i18n"

const blogPosts = [
  {
    id: 1,
    titleEn: "Strategic Partnership Development in 2024",
    titleVi: "Phát triển Đối tác Chiến lược năm 2024",
    excerptEn:
      "Learn key strategies for building and scaling strategic partnerships that drive business growth and market expansion.",
    excerptVi:
      "Tìm hiểu các chiến lược chính để xây dựng và mở rộng các đối tác chiến lược thúc đẩy tăng trưởng kinh doanh.",
    image: "/blog-nextjs-15.jpg",
    author: "Trịnh Bá Lâm",
    date: "Oct 15, 2024",
    categoryEn: "Partnership",
    categoryVi: "Đối tác",
    readTime: "5 min read",
    slug: "strategic-partnership-development-2024",
  },
  {
    id: 2,
    titleEn: "Building High-Performance Sales Teams",
    titleVi: "Xây dựng Đội Sales Hiệu suất Cao",
    excerptEn:
      "Explore proven methods for recruiting, training, and scaling sales teams that consistently exceed targets.",
    excerptVi: "Khám phá các phương pháp đã được chứng minh để tuyển dụng, đào tạo và mở rộng đội sales vượt mục tiêu.",
    image: "/blog-rsc.jpg",
    author: "Trịnh Bá Lâm",
    date: "Oct 10, 2024",
    categoryEn: "Sales",
    categoryVi: "Bán hàng",
    readTime: "8 min read",
    slug: "building-high-performance-sales-teams",
  },
  {
    id: 3,
    titleEn: "Market Entry Strategy & Go-to-Market Planning",
    titleVi: "Chiến lược Vào thị trường & Kế hoạch Go-to-Market",
    excerptEn:
      "Best practices for analyzing markets, developing GTM strategies, and successfully entering new geographic regions.",
    excerptVi:
      "Các thực hành tốt nhất để phân tích thị trường, phát triển chiến lược GTM và vào thị trường mới thành công.",
    image: "/blog-nodejs-api.jpg",
    author: "Trịnh Bá Lâm",
    date: "Oct 5, 2024",
    categoryEn: "Strategy",
    categoryVi: "Chiến lược",
    readTime: "10 min read",
    slug: "market-entry-strategy-gtm-planning",
  },
]

export function BlogSection() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            {language === "en" ? "Latest Articles" : "Bài viết Mới nhất"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            {language === "en"
              ? "Insights and strategies on business development, sales, and market expansion."
              : "Những hiểu biết và chiến lược về phát triển kinh doanh, bán hàng và mở rộng thị trường."}
          </p>
        </div>

        {/* Blog posts grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {blogPosts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col"
            >
              {/* Blog image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={language === "en" ? post.titleEn : post.titleVi}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
                {/* Category badge */}
                <div className="absolute top-3 right-3">
                  <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-primary text-primary-foreground">
                    {language === "en" ? post.categoryEn : post.categoryVi}
                  </span>
                </div>
              </div>

              {/* Blog content */}
              <CardHeader>
                <CardTitle className="text-xl line-clamp-2">
                  {language === "en" ? post.titleEn : post.titleVi}
                </CardTitle>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {language === "en" ? post.excerptEn : post.excerptVi}
                </p>
              </CardHeader>

              <CardContent className="flex-1 flex flex-col justify-between space-y-4">
                {/* Meta information */}
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{post.author}</span>
                  </div>
                  <div className="text-xs">{post.readTime}</div>
                </div>

                {/* Read more button */}
                <Link href={`/blog/${post.slug}`}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2 p-0 h-auto text-primary hover:text-primary hover:bg-transparent"
                  >
                    {language === "en" ? "Read Article" : "Đọc bài viết"}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center">
          <Link href="/blog">
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              {language === "en" ? "View All Articles" : "Xem tất cả bài viết"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

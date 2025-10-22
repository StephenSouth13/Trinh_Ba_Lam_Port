"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { caseStudiesData } from "@/lib/case-studies-data"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FeaturedCaseStudies() {
  const { language } = useLanguage()

  const featured = caseStudiesData.slice(0, 4)

  return (
    <section className="py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {language === "en" ? "Featured Case Studies" : "Các Dự án Nổi bật"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "Explore our most impactful projects and success stories"
              : "Khám phá các dự án và câu chuyện thành công có tác động nhất của chúng tôi"}
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {featured.map((caseStudy) => (
            <Link key={caseStudy.id} href={`/case-studies/${caseStudy.slug}`} className="group">
              <div className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                  <img
                    src={caseStudy.image || "/placeholder.svg"}
                    alt={language === "en" ? caseStudy.titleEn : caseStudy.titleVi}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="inline-block px-3 py-1 bg-primary text-primary-foreground text-sm font-medium rounded-full">
                      {language === "en" ? caseStudy.category : caseStudy.categoryVi}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                    {language === "en" ? caseStudy.titleEn : caseStudy.titleVi}
                  </h3>
                  <p className="text-muted-foreground mb-4 flex-1">
                    {language === "en" ? caseStudy.descriptionEn : caseStudy.descriptionVi}
                  </p>
                  <div className="text-sm text-primary font-medium">
                    {language === "en" ? caseStudy.metrics : caseStudy.metricsVi}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <Link href="/case-studies">
            <Button size="lg" className="gap-2">
              {language === "en" ? "View All Case Studies" : "Xem Tất cả Dự án"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}

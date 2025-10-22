"use client"

import { ExternalLink, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/i18n"

const caseStudies = [
  {
    id: 1,
    titleEn: "Tech Solutions Vietnam - Partnership Expansion",
    titleVi: "Tech Solutions Vietnam - Mở rộng Đối tác",
    descriptionEn:
      "Led strategic partnership expansion resulting in 150% revenue growth over 3 years with 50+ enterprise clients.",
    descriptionVi:
      "Lãnh đạo mở rộng đối tác chiến lược tạo ra tăng trưởng doanh thu 150% trong 3 năm với 50+ khách hàng doanh nghiệp.",
    results: ["150% Revenue Growth", "50+ Partners", "5 New Markets"],
    resultsVi: ["Tăng 150% Doanh thu", "50+ Đối tác", "5 Thị trường Mới"],
    category: "Partnership Development",
    categoryVi: "Phát triển Đối tác",
    metrics: "3 Years | 50+ Partners | $5M+ Revenue",
    metricsVi: "3 Năm | 50+ Đối tác | $5M+ Doanh thu",
    slug: "tech-solutions-vietnam-partnership-expansion",
  },
  {
    id: 2,
    titleEn: "Digital Marketing Agency - Sales Team Building",
    titleVi: "Công ty Tiếp thị Kỹ thuật số - Xây dựng Đội Sales",
    descriptionEn:
      "Built and scaled a high-performing sales team from 0 to 10 professionals, achieving 120% revenue growth.",
    descriptionVi:
      "Xây dựng và mở rộng đội sales hiệu suất cao từ 0 lên 10 chuyên gia, đạt tăng trưởng doanh thu 120%.",
    results: ["120% Revenue Growth", "10 Sales Team", "30+ Trained"],
    resultsVi: ["Tăng 120% Doanh thu", "Đội 10 Sales", "30+ Được đào tạo"],
    category: "Team Building",
    categoryVi: "Xây dựng Đội ngũ",
    metrics: "2 Years | 10 Team Members | $3M+ Revenue",
    metricsVi: "2 Năm | 10 Thành viên | $3M+ Doanh thu",
    slug: "digital-marketing-agency-sales-team-building",
  },
  {
    id: 3,
    titleEn: "E-commerce Platform - Merchant Onboarding",
    titleVi: "Nền tảng Thương mại điện tử - Onboard Merchants",
    descriptionEn:
      "Developed merchant acquisition strategy, onboarding 100+ brands and increasing GMV by 80% in 2 years.",
    descriptionVi: "Phát triển chiến lược thu hút merchants, onboard 100+ thương hiệu và tăng GMV 80% trong 2 năm.",
    results: ["80% GMV Growth", "100+ Merchants", "Top Brands"],
    resultsVi: ["Tăng 80% GMV", "100+ Merchants", "Top Brands"],
    category: "Market Expansion",
    categoryVi: "Mở rộng Thị trường",
    metrics: "2 Years | 100+ Merchants | $8M+ GMV",
    metricsVi: "2 Năm | 100+ Merchants | $8M+ GMV",
    slug: "e-commerce-platform-merchant-onboarding",
  },
  {
    id: 4,
    titleEn: "B2B Sales Channel Development",
    titleVi: "Phát triển Kênh Bán hàng B2B",
    descriptionEn:
      "Established and scaled B2B sales channels for digital marketing products, creating new revenue streams.",
    descriptionVi: "Thiết lập và mở rộng kênh bán hàng B2B cho các sản phẩm digital marketing, tạo dòng doanh thu mới.",
    results: ["New Revenue Stream", "Enterprise Clients", "Scalable Model"],
    resultsVi: ["Dòng Doanh thu Mới", "Khách hàng Doanh nghiệp", "Mô hình Có thể mở rộng"],
    category: "Sales Strategy",
    categoryVi: "Chiến lược Bán hàng",
    metrics: "Ongoing | 30+ Enterprise | $2M+ ARR",
    metricsVi: "Đang tiếp tục | 30+ Doanh nghiệp | $2M+ ARR",
    slug: "b2b-sales-channel-development",
  },
  {
    id: 5,
    titleEn: "Strategic Market Analysis & Entry",
    titleVi: "Phân tích Thị trường & Vào thị trường Chiến lược",
    descriptionEn: "Conducted market research and developed go-to-market strategies for 5 new geographic regions.",
    descriptionVi: "Tiến hành nghiên cứu thị trường và phát triển chiến lược go-to-market cho 5 vùng địa lý mới.",
    results: ["5 New Markets", "Market Research", "GTM Strategy"],
    resultsVi: ["5 Thị trường Mới", "Nghiên cứu Thị trường", "Chiến lược GTM"],
    category: "Market Strategy",
    categoryVi: "Chiến lược Thị trường",
    metrics: "1 Year | 5 Regions | $10M+ Potential",
    metricsVi: "1 Năm | 5 Vùng | $10M+ Tiềm năng",
    slug: "strategic-market-analysis-entry",
  },
  {
    id: 6,
    titleEn: "Partnership & Vendor Management",
    titleVi: "Quản lý Đối tác & Nhà cung cấp",
    descriptionEn:
      "Managed relationships with 50+ strategic partners and vendors, optimizing collaboration and revenue sharing.",
    descriptionVi:
      "Quản lý mối quan hệ với 50+ đối tác chiến lược và nhà cung cấp, tối ưu hóa hợp tác và chia sẻ doanh thu.",
    results: ["50+ Partners", "Revenue Optimization", "Long-term Relationships"],
    resultsVi: ["50+ Đối tác", "Tối ưu Doanh thu", "Quan hệ Dài hạn"],
    category: "Partnership",
    categoryVi: "Đối tác",
    metrics: "3+ Years | 50+ Partners | $15M+ Revenue",
    metricsVi: "3+ Năm | 50+ Đối tác | $15M+ Doanh thu",
    slug: "partnership-vendor-management",
  },
]

export function CaseStudiesGrid() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t.projects.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">{t.projects.description}</p>
        </div>

        {/* Case Studies grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <Card key={study.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
              {/* Header with category */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-6 border-b">
                <Badge className="mb-3" variant="secondary">
                  {language === "en" ? study.category : study.categoryVi}
                </Badge>
                <h3 className="text-xl font-bold text-foreground">
                  {language === "en" ? study.titleEn : study.titleVi}
                </h3>
              </div>

              {/* Content */}
              <CardContent className="p-6 flex-1 flex flex-col gap-4">
                <p className="text-muted-foreground">{language === "en" ? study.descriptionEn : study.descriptionVi}</p>

                {/* Results */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">
                    {language === "en" ? "Key Results" : "Kết quả Chính"}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(language === "en" ? study.results : study.resultsVi).map((result, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-1 text-xs bg-primary/10 text-primary px-2 py-1 rounded"
                      >
                        <TrendingUp className="h-3 w-3" />
                        {result}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Metrics */}
                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">{language === "en" ? study.metrics : study.metricsVi}</p>
                </div>
              </CardContent>

              {/* Action button */}
              <div className="p-6 border-t">
                <Link href={`/case-studies/${study.slug}`}>
                  <Button size="sm" className="w-full gap-2">
                    {t.projects.viewDetails}
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

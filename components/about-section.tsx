"use client"

import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/i18n"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2 } from "lucide-react"

export function AboutSection() {
  const { language } = useLanguage()
  const t = translations[language]

  const highlights =
    language === "en"
      ? [
          "8+ years in Business Development",
          "50+ Strategic Partnerships",
          "150% Revenue Growth",
          "20+ Team Members Led",
          "5 New Markets Expanded",
          "Expert in B2B & B2C Sales",
        ]
      : [
          "8+ năm Phát triển Kinh doanh",
          "50+ Đối tác Chiến lược",
          "Tăng trưởng Doanh thu 150%",
          "Lãnh đạo 20+ Thành viên",
          "Mở rộng 5 Thị trường Mới",
          "Chuyên gia B2B & B2C Sales",
        ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="mx-auto max-w-5xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t.about.title}</h2>
        </div>

        {/* About content */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Description */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed text-balance">{t.about.description}</p>

            {/* Key Skills */}
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">
                {language === "en" ? "Core Competencies" : "Năng lực Cốt lõi"}
              </h3>
              <div className="flex flex-wrap gap-2">
                {t.about.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="px-4 py-2 text-sm">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Highlights */}
          <div className="space-y-3">
            {highlights.map((highlight, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{highlight}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

"use client"

import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"

const testimonials = [
  {
    id: 1,
    quoteEn:
      "Trịnh's strategic approach to business development transformed our partnership program. His ability to identify and nurture key relationships resulted in 150% revenue growth.",
    quoteVi:
      "Cách tiếp cận chiến lược của Trịnh đối với phát triển kinh doanh đã biến đổi chương trình đối tác của chúng tôi. Khả năng xác định và nuôi dưỡng các mối quan hệ chính của anh ấy đã tạo ra tăng trưởng doanh thu 150%.",
    author: "Nguyễn Văn A",
    titleEn: "CEO, Tech Solutions Vietnam",
    titleVi: "CEO, Tech Solutions Vietnam",
    rating: 5,
  },
  {
    id: 2,
    quoteEn:
      "Working with Trịnh on our market expansion was exceptional. He brought strategic insights and executed flawlessly, opening 5 new markets in just 18 months.",
    quoteVi:
      "Làm việc với Trịnh về mở rộng thị trường của chúng tôi là ngoạn mục. Anh ấy mang lại những hiểu biết chiến lược và thực hiện hoàn hảo, mở ra 5 thị trường mới chỉ trong 18 tháng.",
    author: "Trần Thị B",
    titleEn: "Director, Digital Marketing Agency",
    titleVi: "Giám đốc, Công ty Tiếp thị Kỹ thuật số",
    rating: 5,
  },
  {
    id: 3,
    quoteEn:
      "Trịnh's leadership in building our sales team was instrumental in our success. He not only recruited top talent but also created a culture of excellence.",
    quoteVi:
      "Sự lãnh đạo của Trịnh trong việc xây dựng đội bán hàng của chúng tôi là rất quan trọng đối với thành công của chúng tôi. Anh ấy không chỉ tuyển dụng những tài năng hàng đầu mà còn tạo ra một nền văn hóa xuất sắc.",
    author: "Phạm Minh C",
    titleEn: "Founder, E-commerce Platform",
    titleVi: "Nhà sáng lập, Nền tảng Thương mại điện tử",
    rating: 5,
  },
  {
    id: 4,
    quoteEn:
      "Trịnh's negotiation skills and business acumen helped us secure partnerships with major brands. His strategic thinking is truly remarkable.",
    quoteVi:
      "Kỹ năng đàm phán và tầm nhìn kinh doanh của Trịnh đã giúp chúng tôi bảo đảm các đối tác với các thương hiệu lớn. Tư duy chiến lược của anh ấy thực sự đáng chú ý.",
    author: "Lê Hoàng D",
    titleEn: "VP Sales, International Corp",
    titleVi: "Phó Chủ tịch Bán hàng, Công ty Quốc tế",
    rating: 5,
  },
]

export function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)
  const { language } = useLanguage()

  useEffect(() => {
    if (!autoPlay) return

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [autoPlay])

  const next = () => {
    setCurrent((prev) => (prev + 1) % testimonials.length)
    setAutoPlay(false)
  }

  const prev = () => {
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setAutoPlay(false)
  }

  const goToSlide = (index: number) => {
    setCurrent(index)
    setAutoPlay(false)
  }

  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            {language === "en" ? "What Partners Say" : "Đối tác nói gì"}
          </h2>
          <p className="text-lg text-muted-foreground text-balance">
            {language === "en"
              ? "Feedback from partners and clients I've worked with."
              : "Phản hồi từ các đối tác và khách hàng tôi đã làm việc cùng."}
          </p>
        </div>

        {/* Carousel container */}
        <div className="relative">
          {/* Testimonial cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div key={testimonial.id} className="w-full flex-shrink-0">
                  <Card className="border-0 bg-card/50 backdrop-blur">
                    <CardContent className="pt-8">
                      <div className="space-y-6">
                        {/* Star rating */}
                        <div className="flex gap-1">
                          {Array.from({ length: testimonial.rating }).map((_, i) => (
                            <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                          ))}
                        </div>

                        {/* Quote */}
                        <blockquote className="text-lg text-foreground italic">
                          "{language === "en" ? testimonial.quoteEn : testimonial.quoteVi}"
                        </blockquote>

                        {/* Author info */}
                        <div className="flex items-center gap-4 pt-4">
                          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold flex-shrink-0">
                            {testimonial.author.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{testimonial.author}</p>
                            <p className="text-sm text-muted-foreground">
                              {language === "en" ? testimonial.titleEn : testimonial.titleVi}
                            </p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex items-center justify-between mt-8">
            <Button
              variant="outline"
              size="icon"
              onClick={prev}
              className="h-10 w-10 bg-transparent"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>

            {/* Dot indicators */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === current ? "bg-primary w-8" : "bg-muted w-2"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={next}
              className="h-10 w-10 bg-transparent"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

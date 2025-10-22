"use client"

import type React from "react"

import { useState } from "react"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export function ContactSection() {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000))
      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } catch (error) {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    {
      icon: Mail,
      labelEn: "Email",
      labelVi: "Email",
      valueEn: "hello@trinhbalm.com",
      valueVi: "hello@trinhbalm.com",
    },
    {
      icon: Phone,
      labelEn: "Phone",
      labelVi: "Điện thoại",
      valueEn: "+84 (0) 123 456 789",
      valueVi: "+84 (0) 123 456 789",
    },
    {
      icon: MapPin,
      labelEn: "Location",
      labelVi: "Địa điểm",
      valueEn: "Ho Chi Minh City, Vietnam",
      valueVi: "Thành phố Hồ Chí Minh, Việt Nam",
    },
  ]

  return (
    <section className="py-20 px-4 md:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            {language === "en" ? "Get In Touch" : "Liên Hệ Với Tôi"}
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {language === "en"
              ? "Have a project in mind? Let's discuss how we can work together."
              : "Có một dự án trong đầu? Hãy thảo luận cách chúng ta có thể làm việc cùng nhau."}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Contact Info Cards */}
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <div
                key={index}
                className="bg-card rounded-lg border border-border p-8 text-center hover:border-primary/50 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">
                  {language === "en" ? info.labelEn : info.labelVi}
                </h3>
                <p className="text-muted-foreground">{language === "en" ? info.valueEn : info.valueVi}</p>
              </div>
            )
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto bg-card rounded-lg border border-border p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {language === "en" ? "Your Name" : "Tên của bạn"}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder={language === "en" ? "John Doe" : "Nguyễn Văn A"}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {language === "en" ? "Email Address" : "Địa chỉ Email"}
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder="john@example.com"
              />
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {language === "en" ? "Subject" : "Chủ đề"}
              </label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                placeholder={language === "en" ? "Project Inquiry" : "Yêu cầu Dự án"}
              />
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                {language === "en" ? "Message" : "Tin nhắn"}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                placeholder={
                  language === "en" ? "Tell me about your project..." : "Hãy cho tôi biết về dự án của bạn..."
                }
              />
            </div>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-700 dark:text-green-400">
                {language === "en"
                  ? "Message sent successfully! I'll get back to you soon."
                  : "Tin nhắn đã được gửi thành công! Tôi sẽ liên hệ lại với bạn sớm."}
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-700 dark:text-red-400">
                {language === "en"
                  ? "Failed to send message. Please try again."
                  : "Không thể gửi tin nhắn. Vui lòng thử lại."}
              </div>
            )}

            {/* Submit Button */}
            <Button type="submit" disabled={isSubmitting} className="w-full gap-2" size="lg">
              <Send className="w-4 h-4" />
              {isSubmitting
                ? language === "en"
                  ? "Sending..."
                  : "Đang gửi..."
                : language === "en"
                  ? "Send Message"
                  : "Gửi Tin nhắn"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

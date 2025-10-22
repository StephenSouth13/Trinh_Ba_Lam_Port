"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/components/language-provider"
import { translations } from "@/lib/i18n"

export function ContactForm() {
  const { language } = useLanguage()
  const t = translations[language]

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
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // Simulate form submission
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Here you would typically send the form data to your backend
      console.log("Form submitted:", formData)

      setSubmitStatus("success")
      setFormData({ name: "", email: "", subject: "", message: "" })

      // Reset status after 3 seconds
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } catch (error) {
      setSubmitStatus("error")
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">{t.contact.title}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">{t.contact.description}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact information */}
          <div className="space-y-6">
            {/* Email */}
            <Card className="border-0 bg-background">
              <CardContent className="pt-6 flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{language === "en" ? "Email" : "Email"}</h3>
                  <a
                    href={`mailto:${t.contact.email}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {t.contact.email}
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Phone */}
            <Card className="border-0 bg-background">
              <CardContent className="pt-6 flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{language === "en" ? "Phone" : "Điện thoại"}</h3>
                  <a
                    href={`tel:${t.contact.phone}`}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    {t.contact.phone}
                  </a>
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="border-0 bg-background">
              <CardContent className="pt-6 flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 flex-shrink-0">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{language === "en" ? "Location" : "Địa điểm"}</h3>
                  <p className="text-muted-foreground">{t.contact.location}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <Card className="border-0 bg-background">
              <CardHeader>
                <CardTitle>{language === "en" ? "Send me a message" : "Gửi cho tôi một tin nhắn"}</CardTitle>
                <CardDescription>
                  {language === "en"
                    ? "I'll get back to you as soon as possible."
                    : "Tôi sẽ liên lạc lại với bạn sớm nhất có thể."}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name field */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                      {language === "en" ? "Name" : "Tên"}
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder={language === "en" ? "Your name" : "Tên của bạn"}
                    />
                  </div>

                  {/* Email field */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Subject field */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                      {language === "en" ? "Subject" : "Chủ đề"}
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                      placeholder={language === "en" ? "Partnership inquiry" : "Yêu cầu hợp tác"}
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                      {language === "en" ? "Message" : "Tin nhắn"}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                      placeholder={
                        language === "en"
                          ? "Tell me about your opportunity..."
                          : "Hãy cho tôi biết về cơ hội của bạn..."
                      }
                    />
                  </div>

                  {/* Status messages */}
                  {submitStatus === "success" && (
                    <div className="p-3 rounded-lg bg-green-500/10 text-green-600 text-sm">
                      {language === "en"
                        ? "Message sent successfully! I'll get back to you soon."
                        : "Tin nhắn đã được gửi thành công! Tôi sẽ liên lạc lại với bạn sớm."}
                    </div>
                  )}
                  {submitStatus === "error" && (
                    <div className="p-3 rounded-lg bg-red-500/10 text-red-600 text-sm">
                      {language === "en"
                        ? "Failed to send message. Please try again."
                        : "Không thể gửi tin nhắn. Vui lòng thử lại."}
                    </div>
                  )}

                  {/* Submit button */}
                  <Button type="submit" disabled={isSubmitting} className="w-full gap-2">
                    {isSubmitting
                      ? language === "en"
                        ? "Sending..."
                        : "Đang gửi..."
                      : language === "en"
                        ? "Send Message"
                        : "Gửi Tin nhắn"}
                    <Send className="h-4 w-4" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

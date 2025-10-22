import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Montserrat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { LanguageProvider } from "@/components/language-provider"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" })

export const metadata: Metadata = {
  title: "Trịnh Bá Lâm - Business Development Expert",
  description:
    "Business Development Expert & Strategic Leader. 8+ years helping companies build sustainable sales strategies, expand partnerships, and achieve smart revenue growth.",
  generator: "quachthanhlong.com",
  keywords: ["Business Development", "Sales Strategy", "Partnership", "Market Expansion", "Vietnam"],
  openGraph: {
    title: "Trịnh Bá Lâm - Business Development Expert",
    description: "Strategic leader with 8+ years in business development and market expansion",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${montserrat.className} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

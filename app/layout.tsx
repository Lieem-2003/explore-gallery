import type React from "react"
import type { Metadata } from "next"
import { Outfit } from "next/font/google" // 👈 đổi Inter thành Outfit
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "sonner"
import "./globals.css"

// 👇 Khai báo font Outfit
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["400", "500", "600", "700"], // tuỳ chỉnh độ dày
})

export const metadata: Metadata = {
  title: "Explore Gallery - Photo Discovery",
  description:
    "Discover and share beautiful photos with advanced search and filtering",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* 👇 Áp dụng font Outfit vào body */}
      <body className={`${outfit.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Toaster />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}

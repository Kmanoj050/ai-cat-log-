import type React from "react"
import type { Metadata } from "next/config"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "AI Tools Hub - Discover the Best AI-Powered Tools",
  description:
    "Explore our curated collection of AI-powered tools for writing, design, development, and more. Find the perfect AI tool for your needs.",
  keywords: ["AI tools", "artificial intelligence", "productivity", "automation", "ChatGPT", "Midjourney"],
  authors: [{ name: "AI Tools Hub" }],
  openGraph: {
    title: "AI Tools Hub - Discover the Best AI-Powered Tools",
    description: "Explore our curated collection of 20+ AI-powered tools for all your needs.",
    type: "website",
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}

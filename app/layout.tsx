import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const display = Playfair_Display({ subsets: ["latin"], variable: "--font-display" })
const body = Inter({ subsets: ["latin"], variable: "--font-body" })

export const metadata: Metadata = {
  title: "ARJUN ARCHITECTS | We Build Your Dream",
  description: "Architectural and interior design firm in Kollegala, Karnataka. We build your dream spaces with integrity and creativity.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body bg-brand-charcoal text-white">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}

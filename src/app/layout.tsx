import type { Metadata } from "next"
import { Archivo, Space_Grotesk } from "next/font/google"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["300", "400", "500", "600", "700"],
})

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  title: "Aryan P. Patel — AI/ML Engineer",
  description: "Building intelligent systems from LLMs to production.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${archivo.variable} ${space.variable} font-archivo`}>{children}</body>
    </html>
  )
}

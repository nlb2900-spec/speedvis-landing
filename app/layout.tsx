import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

export const metadata: Metadata = {
  title: "Speedvis - Devis professionnels en 5 minutes pour artisans",
  description:
    "Créez des devis professionnels en PDF en 5 minutes. Solution complète pour plombiers et artisans : champs conditionnels, tarifs dynamiques, validation simple.",
  generator: "v0.app",
  keywords: "devis plombier, devis artisan, PDF automatique, logiciel devis, gestion devis",
  openGraph: {
    title: "Speedvis - Devis professionnels en 5 minutes",
    description: "Des devis pros en 5 minutes, PDF auto + validation artisan.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}

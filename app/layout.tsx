import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
})

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-serif",
})

export const metadata: Metadata = {
  title: "Luxury Living - Corretora de Imóveis de Luxo",
  description: "Especialistas em imóveis de luxo no Rio de Janeiro. Descubra propriedades exclusivas que redefinem o conceito de luxo e sofisticação.",
  keywords: ["imóveis de luxo", "Rio de Janeiro", "corretora", "propriedades exclusivas", "imóveis premium"],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}

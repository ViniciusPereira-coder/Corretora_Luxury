import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luxury NovaEra | Imóveis de alto padrão no Rio",
  description:
    "Plataforma moderna para descoberta e negociação de imóveis de luxo com curadoria, dados e atendimento premium.",
  keywords: ["imóveis de luxo", "Rio de Janeiro", "corretora", "alto padrão", "luxury real estate"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans">{children}</body>
    </html>
  );
}

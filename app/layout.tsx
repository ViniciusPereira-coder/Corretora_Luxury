import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Luxury NovaEra | Imóveis de alto padrão no Brasil",
  description:
    "Plataforma completa para descobrir, comparar, favoritar e investir em imóveis premium no Brasil.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="font-sans bg-[#f8f5ef]">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gem } from "lucide-react";

const links = [
  { href: "/", label: "Início" },
  { href: "/imoveis", label: "Imóveis" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/investimentos", label: "Investimentos" },
];

export default function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#2f2c79]/10 bg-[#f8f5ef]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-2 font-semibold text-[#2f2c79]">
          <span className="rounded-lg bg-[#2f2c79] p-1.5 text-[#e8c39e]"><Gem className="h-4 w-4" /></span>
          Luxury NovaEra
        </Link>
        <nav className="flex items-center gap-2 text-sm">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 transition ${active ? "bg-[#2f2c79] text-white" : "text-[#2f2c79] hover:bg-[#2f2c79]/10"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

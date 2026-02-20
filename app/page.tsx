"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { properties, formatBRL } from "@/lib/properties";

const stats = [
  { label: "Imóveis selecionados", value: "+220" },
  { label: "Cidades premium", value: "12" },
  { label: "Atendimento", value: "24/7" },
];

export default function HomePage() {
  const featured = useMemo(() => properties.filter((property) => property.featured).slice(0, 5), []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % featured.length);
    }, 4200);

    return () => clearInterval(timer);
  }, [featured.length]);

  const activeProperty = featured[index];

  return (
    <main className="min-h-screen bg-[#f6f3ee] text-[#151433]">
      <section className="relative overflow-hidden border-b border-[#2f2c79]/15 bg-[#11102b]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(232,195,158,0.35),transparent_35%),radial-gradient(circle_at_80%_5%,rgba(110,106,201,0.45),transparent_40%)]" />

        <div className="relative mx-auto max-w-7xl px-6 pb-14 pt-14 lg:px-10 lg:pb-20">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex rounded-full border border-[#e8c39e]/40 bg-[#e8c39e]/20 px-4 py-1 text-xs tracking-wide text-[#f7dec3]">
                LUXURY NOVAERA • BRASIL
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
                Casas extraordinárias.
                <br />
                Experiência sofisticada.
              </h1>
            </div>
            <div className="flex gap-3">
              <Link href="/imoveis" className="rounded-full bg-[#e8c39e] px-6 py-3 text-sm font-semibold text-[#2f2c79] hover:bg-[#f1d3b2]">
                Ver catálogo
              </Link>
              <Link href="/investimentos" className="rounded-full border border-white/25 px-6 py-3 text-sm text-white hover:bg-white/10">
                Simular
              </Link>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="relative overflow-hidden rounded-[30px] border border-white/20 bg-black/20">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProperty.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0.1 }}
                  transition={{ duration: 0.6 }}
                  className="relative h-[430px]"
                >
                  <img src={activeProperty.image} alt={activeProperty.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white md:p-8">
                    <p className="mb-2 text-xs uppercase tracking-[0.2em] text-[#e8c39e]">{activeProperty.type}</p>
                    <h2 className="text-3xl font-semibold md:text-4xl">{activeProperty.title}</h2>
                    <p className="mt-2 flex items-center gap-2 text-sm text-white/85">
                      <MapPin className="h-4 w-4" /> {activeProperty.location}
                    </p>
                    <div className="mt-4 flex items-center justify-between gap-4">
                      <p className="text-xl font-semibold text-[#f5d8b9]">{formatBRL(activeProperty.price)}</p>
                      <Link href="/imoveis" className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm backdrop-blur hover:bg-white/30">
                        Detalhes <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <button
                onClick={() => setIndex((prev) => (prev - 1 + featured.length) % featured.length)}
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/25 bg-black/30 p-2 text-white backdrop-blur hover:bg-black/45"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => setIndex((prev) => (prev + 1) % featured.length)}
                className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/25 bg-black/30 p-2 text-white backdrop-blur hover:bg-black/45"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              {featured.map((property, itemIndex) => {
                const active = itemIndex === index;
                return (
                  <button
                    key={property.id}
                    onClick={() => setIndex(itemIndex)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[#e8c39e]/80 bg-white/15 text-white"
                        : "border-white/15 bg-white/5 text-white/75 hover:bg-white/10"
                    }`}
                  >
                    <p className="line-clamp-1 font-medium">{property.title}</p>
                    <p className="mt-1 text-xs text-[#d8d7f1]">{property.city}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-2xl border border-[#2f2c79]/10 bg-white p-5">
              <p className="text-3xl font-semibold text-[#2f2c79]">{stat.value}</p>
              <p className="text-sm text-[#5a5789]">{stat.label}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

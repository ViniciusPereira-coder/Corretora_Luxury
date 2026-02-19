"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bath,
  Bed,
  CheckCircle2,
  Compass,
  Filter,
  Gem,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Square,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type Property = {
  id: number;
  title: string;
  district: string;
  type: "Cobertura" | "Mansão" | "Apartamento" | "Casa";
  bedrooms: number;
  bathrooms: number;
  area: number;
  price: number;
  tag: string;
};

const properties: Property[] = [
  {
    id: 1,
    title: "Sky Penthouse Atlântica",
    district: "Ipanema",
    type: "Cobertura",
    bedrooms: 4,
    bathrooms: 6,
    area: 740,
    price: 21_900_000,
    tag: "Vista 360º",
  },
  {
    id: 2,
    title: "Mansão Reserva Tijuca",
    district: "Barra da Tijuca",
    type: "Mansão",
    bedrooms: 7,
    bathrooms: 9,
    area: 1_980,
    price: 32_000_000,
    tag: "Condomínio fechado",
  },
  {
    id: 3,
    title: "Apartamento Signature Leblon",
    district: "Leblon",
    type: "Apartamento",
    bedrooms: 3,
    bathrooms: 4,
    area: 340,
    price: 12_500_000,
    tag: "Design autoral",
  },
  {
    id: 4,
    title: "Casa Floresta Urbana",
    district: "Jardim Botânico",
    type: "Casa",
    bedrooms: 5,
    bathrooms: 7,
    area: 910,
    price: 16_400_000,
    tag: "Biofilia + automação",
  },
];

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

export default function Page() {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [maxPrice, setMaxPrice] = useState("all");

  const filtered = useMemo(() => {
    return properties.filter((property) => {
      const matchesText =
        property.title.toLowerCase().includes(query.toLowerCase()) ||
        property.district.toLowerCase().includes(query.toLowerCase());
      const matchesType = typeFilter === "all" || property.type === typeFilter;
      const matchesPrice =
        maxPrice === "all" || property.price <= Number(maxPrice);

      return matchesText && matchesType && matchesPrice;
    });
  }, [query, typeFilter, maxPrice]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(52,211,153,0.2),transparent_35%),radial-gradient(circle_at_80%_10%,rgba(59,130,246,0.2),transparent_35%),linear-gradient(to_bottom,rgba(15,23,42,0.6),rgba(2,6,23,1))]" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-14">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-emerald-400/20 p-2 text-emerald-300">
                <Gem className="h-5 w-5" />
              </div>
              <p className="font-semibold tracking-wide text-white">Luxury NovaEra</p>
            </div>
            <Button className="rounded-full bg-white/10 text-white backdrop-blur hover:bg-white/20">
              Agendar consultoria
            </Button>
          </header>

          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-emerald-300/10 px-4 py-1 text-sm text-emerald-200">
                <Sparkles className="h-4 w-4" /> Plataforma reinventada para alto padrão
              </p>
              <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
                O novo jeito de encontrar imóveis de luxo no Rio.
              </h1>
              <p className="max-w-xl text-base text-slate-300 md:text-lg">
                Experiência premium, análise inteligente e atendimento humano em um fluxo moderno,
                visual e 100% responsivo.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button className="rounded-full bg-emerald-400 px-6 font-semibold text-slate-950 hover:bg-emerald-300">
                  Ver oportunidades <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="rounded-full border-white/25 bg-transparent text-white hover:bg-white/10">
                  <Play className="mr-2 h-4 w-4" /> Tour da plataforma
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="rounded-3xl border border-white/15 bg-white/5 p-5 shadow-2xl backdrop-blur"
            >
              <div className="grid grid-cols-2 gap-4">
                {["Curadoria IA", "Tour 3D", "Dados de ROI", "Concierge"].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-300">{item}</p>
                    <p className="mt-2 text-xl font-semibold text-white">Ativo</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
        <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-6 md:p-8">
          <div className="mb-5 flex items-center gap-2 text-sm text-slate-300">
            <Filter className="h-4 w-4" /> Busca inteligente
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busque por bairro ou nome"
              className="border-white/10 bg-slate-800 text-white"
            />
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="border-white/10 bg-slate-800 text-white">
                <SelectValue placeholder="Tipo do imóvel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os tipos</SelectItem>
                <SelectItem value="Cobertura">Cobertura</SelectItem>
                <SelectItem value="Mansão">Mansão</SelectItem>
                <SelectItem value="Apartamento">Apartamento</SelectItem>
                <SelectItem value="Casa">Casa</SelectItem>
              </SelectContent>
            </Select>
            <Select value={maxPrice} onValueChange={setMaxPrice}>
              <SelectTrigger className="border-white/10 bg-slate-800 text-white">
                <SelectValue placeholder="Preço máximo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Sem limite</SelectItem>
                <SelectItem value="15000000">Até R$ 15M</SelectItem>
                <SelectItem value="25000000">Até R$ 25M</SelectItem>
                <SelectItem value="40000000">Até R$ 40M</SelectItem>
              </SelectContent>
            </Select>
            <Button className="h-10 rounded-xl bg-emerald-400 font-semibold text-slate-950 hover:bg-emerald-300">
              Buscar agora
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((property) => (
            <article key={property.id} className="group rounded-3xl border border-white/10 bg-slate-900 p-6 transition hover:border-emerald-300/50">
              <p className="inline-flex rounded-full bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">{property.tag}</p>
              <h3 className="mt-4 text-2xl font-semibold">{property.title}</h3>
              <p className="mt-2 flex items-center gap-2 text-slate-400"><MapPin className="h-4 w-4" /> {property.district}</p>
              <div className="mt-4 grid grid-cols-3 gap-3 text-sm text-slate-300">
                <span className="flex items-center gap-1"><Bed className="h-4 w-4" /> {property.bedrooms}</span>
                <span className="flex items-center gap-1"><Bath className="h-4 w-4" /> {property.bathrooms}</span>
                <span className="flex items-center gap-1"><Square className="h-4 w-4" /> {property.area}m²</span>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <p className="text-xl font-semibold text-emerald-300">{currencyFormatter.format(property.price)}</p>
                <Button variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
                  Detalhes
                </Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/40">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 py-14 md:grid-cols-3 lg:px-10">
          {[
            { icon: TrendingUp, title: "ROI até 16,8%", text: "Recomendação com base em dados e potencial de valorização." },
            { icon: ShieldCheck, title: "Due diligence", text: "Validação documental e jurídica em fluxo transparente." },
            { icon: Compass, title: "Jornada guiada", text: "Do match ao fechamento com suporte de especialista dedicado." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-white/10 bg-slate-950 p-6">
              <item.icon className="h-6 w-6 text-emerald-300" />
              <h4 className="mt-4 text-xl font-semibold">{item.title}</h4>
              <p className="mt-2 text-slate-400">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
        <div className="rounded-3xl border border-emerald-300/20 bg-gradient-to-r from-emerald-400/15 to-cyan-400/10 p-8 md:flex md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-emerald-200">Pronto para elevar seu padrão?</p>
            <h2 className="mt-3 text-3xl font-semibold">Receba uma seleção exclusiva em até 24h.</h2>
            <p className="mt-2 text-slate-300">Sem spam, sem perda de tempo, só imóveis alinhados ao seu perfil.</p>
          </div>
          <Button className="mt-6 rounded-full bg-white px-7 font-semibold text-slate-950 hover:bg-slate-200 md:mt-0">
            Quero minha curadoria
          </Button>
        </div>

        <div className="mt-8 grid gap-4 text-sm text-slate-300 md:grid-cols-3">
          {["Atendimento consultivo", "Tecnologia proprietária", "Ponta a ponta com transparência"].map((benefit) => (
            <p key={benefit} className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-900 p-4">
              <CheckCircle2 className="h-4 w-4 text-emerald-300" /> {benefit}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}

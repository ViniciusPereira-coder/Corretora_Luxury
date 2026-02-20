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
  city: string;
  type: "Cobertura" | "Mansão" | "Apartamento" | "Casa";
  bedrooms: number;
  bathrooms: number;
  area: number;
  price: number;
  tag: string;
  image: string;
};

const properties: Property[] = [
  {
    id: 1,
    title: "Sky Penthouse Atlântica",
    district: "Ipanema",
    city: "Rio de Janeiro",
    type: "Cobertura",
    bedrooms: 4,
    bathrooms: 6,
    area: 740,
    price: 21_900_000,
    tag: "Vista para o mar",
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    title: "Mansão Reserva Tijuca",
    district: "Barra da Tijuca",
    city: "Rio de Janeiro",
    type: "Mansão",
    bedrooms: 7,
    bathrooms: 9,
    area: 1_980,
    price: 32_000_000,
    tag: "Condomínio fechado",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Apartamento Signature Leblon",
    district: "Leblon",
    city: "Rio de Janeiro",
    type: "Apartamento",
    bedrooms: 3,
    bathrooms: 4,
    area: 340,
    price: 12_500_000,
    tag: "Design autoral",
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    title: "Casa Floresta Urbana",
    district: "Jardim Botânico",
    city: "Rio de Janeiro",
    type: "Casa",
    bedrooms: 5,
    bathrooms: 7,
    area: 910,
    price: 16_400_000,
    tag: "Biofilia + automação",
    image: "https://images.unsplash.com/photo-1600607687644-c7f34b5063ec?auto=format&fit=crop&w=1600&q=80",
  },
];

const featuredDestinations = [
  {
    city: "Rio de Janeiro",
    spotlight: "Vista para praia e cartão-postal",
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1400&q=80",
  },
  {
    city: "São Paulo",
    spotlight: "Bairros nobres e mobilidade total",
    image: "https://images.unsplash.com/photo-1543059080-f9b1272213d5?auto=format&fit=crop&w=1400&q=80",
  },
  {
    city: "Florianópolis",
    spotlight: "Vida premium entre natureza e tecnologia",
    image: "https://images.unsplash.com/photo-1599932542490-901f5db0f8f9?auto=format&fit=crop&w=1400&q=80",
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
        property.district.toLowerCase().includes(query.toLowerCase()) ||
        property.city.toLowerCase().includes(query.toLowerCase());
      const matchesType = typeFilter === "all" || property.type === typeFilter;
      const matchesPrice =
        maxPrice === "all" || property.price <= Number(maxPrice);

      return matchesText && matchesType && matchesPrice;
    });
  }, [query, typeFilter, maxPrice]);

  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#1f1e38]">
      <section className="relative overflow-hidden border-b border-[#2f2c79]/20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(232,195,158,0.35),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(47,44,121,0.25),transparent_40%),linear-gradient(to_bottom,#2f2c79,#24215f)]" />
        <div className="relative mx-auto flex w-full max-w-7xl flex-col gap-12 px-6 pb-16 pt-10 lg:px-10 lg:pb-24 lg:pt-14">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-[#e8c39e]/30 p-2 text-[#f8f5ef]">
                <Gem className="h-5 w-5" />
              </div>
              <p className="font-semibold tracking-wide text-white">Luxury NovaEra</p>
            </div>
            <Button className="rounded-full border border-white/30 bg-white/15 text-white backdrop-blur hover:bg-white/25">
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
              <p className="inline-flex items-center gap-2 rounded-full border border-[#e8c39e]/45 bg-[#e8c39e]/20 px-4 py-1 text-sm text-[#f7e4d0]">
                <Sparkles className="h-4 w-4" /> Plataforma premium inspirada no jeito brasileiro de morar
              </p>
              <h1 className="text-4xl font-semibold leading-tight text-white md:text-6xl">
                O jeito QuintoAndar de usar, com design mais sofisticado e foco em imóveis únicos.
              </h1>
              <p className="max-w-xl text-base text-[#d8d7f1] md:text-lg">
                Descubra casas e apartamentos com fotos reais dos bairros, filtros intuitivos e atendimento próximo para quem compra, investe ou mora no Brasil.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button className="rounded-full bg-[#e8c39e] px-6 font-semibold text-[#2f2c79] hover:bg-[#f0d0b0]">
                  Ver oportunidades <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" className="rounded-full border-white/35 bg-transparent text-white hover:bg-white/10">
                  <Play className="mr-2 h-4 w-4" /> Tour da plataforma
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl backdrop-blur"
            >
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Curadoria IA", "Ativo"],
                  ["Tour 3D", "Ativo"],
                  ["Dados de ROI", "Atualizado"],
                  ["Concierge", "24/7"],
                ].map(([item, status]) => (
                  <div key={item} className="rounded-2xl border border-white/20 bg-[#2a2766]/70 p-4">
                    <p className="text-sm text-[#d8d7f1]">{item}</p>
                    <p className="mt-2 text-xl font-semibold text-[#f5ddc1]">{status}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
        <div className="rounded-3xl border border-[#2f2c79]/15 bg-white p-6 shadow-sm md:p-8">
          <div className="mb-5 flex items-center gap-2 text-sm text-[#514f78]">
            <Filter className="h-4 w-4" /> Busca intuitiva
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Busque por cidade, bairro ou nome"
              className="border-[#2f2c79]/15 bg-[#f7f6fc] text-[#2f2c79]"
            />
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="border-[#2f2c79]/15 bg-[#f7f6fc] text-[#2f2c79]">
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
              <SelectTrigger className="border-[#2f2c79]/15 bg-[#f7f6fc] text-[#2f2c79]">
                <SelectValue placeholder="Preço máximo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Sem limite</SelectItem>
                <SelectItem value="15000000">Até R$ 15M</SelectItem>
                <SelectItem value="25000000">Até R$ 25M</SelectItem>
                <SelectItem value="40000000">Até R$ 40M</SelectItem>
              </SelectContent>
            </Select>
            <Button className="h-10 rounded-xl bg-[#2f2c79] font-semibold text-white hover:bg-[#25235e]">
              Buscar agora
            </Button>
          </div>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {filtered.map((property) => (
            <article key={property.id} className="group overflow-hidden rounded-3xl border border-[#2f2c79]/10 bg-white transition hover:border-[#2f2c79]/35 hover:shadow-lg">
              <div className="relative h-52 w-full">
                <img src={property.image} alt={property.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <p className="absolute left-4 top-4 inline-flex rounded-full bg-[#2f2c79]/85 px-3 py-1 text-xs text-[#f7e4d0]">{property.tag}</p>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-semibold text-[#2f2c79]">{property.title}</h3>
                <p className="mt-2 flex items-center gap-2 text-[#5a5789]"><MapPin className="h-4 w-4" /> {property.district} • {property.city}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-sm text-[#514f78]">
                  <span className="flex items-center gap-1"><Bed className="h-4 w-4" /> {property.bedrooms}</span>
                  <span className="flex items-center gap-1"><Bath className="h-4 w-4" /> {property.bathrooms}</span>
                  <span className="flex items-center gap-1"><Square className="h-4 w-4" /> {property.area}m²</span>
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-xl font-semibold text-[#2f2c79]">{currencyFormatter.format(property.price)}</p>
                  <Button variant="outline" className="border-[#2f2c79]/35 bg-transparent text-[#2f2c79] hover:bg-[#2f2c79]/10">
                    Detalhes
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-[#2f2c79]/10 bg-[#f1e8df]">
        <div className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
          <h2 className="text-2xl font-semibold text-[#2f2c79] md:text-3xl">Descubra os destinos mais buscados no Brasil</h2>
          <p className="mt-2 text-[#5a5789]">Fotos dos lugares e leitura visual rápida para escolher sua próxima região com confiança.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {featuredDestinations.map((destination) => (
              <article key={destination.city} className="overflow-hidden rounded-2xl border border-[#2f2c79]/15 bg-white">
                <img src={destination.image} alt={destination.city} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-[#2f2c79]">{destination.city}</h3>
                  <p className="mt-1 text-sm text-[#5a5789]">{destination.spotlight}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#2f2c79]/10 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-5 px-6 py-14 md:grid-cols-3 lg:px-10">
          {[
            { icon: TrendingUp, title: "ROI até 16,8%", text: "Recomendação com base em dados e potencial de valorização local." },
            { icon: ShieldCheck, title: "Due diligence", text: "Validação documental e jurídica em fluxo transparente e brasileiro." },
            { icon: Compass, title: "Jornada guiada", text: "Da pesquisa ao contrato com atendimento humano e linguagem simples." },
          ].map((item) => (
            <div key={item.title} className="rounded-2xl border border-[#2f2c79]/10 bg-[#faf9ff] p-6">
              <item.icon className="h-6 w-6 text-[#2f2c79]" />
              <h4 className="mt-4 text-xl font-semibold text-[#2f2c79]">{item.title}</h4>
              <p className="mt-2 text-[#5a5789]">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-16 lg:px-10">
        <div className="rounded-3xl border border-[#2f2c79]/20 bg-gradient-to-r from-[#2f2c79] to-[#3a368f] p-8 text-white md:flex md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-widest text-[#e8c39e]">Pronto para elevar seu padrão?</p>
            <h2 className="mt-3 text-3xl font-semibold">Receba uma seleção exclusiva em até 24h.</h2>
            <p className="mt-2 text-[#d8d7f1]">Sem spam, sem perda de tempo, só imóveis alinhados ao seu perfil.</p>
          </div>
          <Button className="mt-6 rounded-full bg-[#e8c39e] px-7 font-semibold text-[#2f2c79] hover:bg-[#f3d5b7] md:mt-0">
            Quero minha curadoria
          </Button>
        </div>

        <div className="mt-8 grid gap-4 text-sm text-[#514f78] md:grid-cols-3">
          {["Atendimento consultivo", "Tecnologia proprietária", "Ponta a ponta com transparência"].map((benefit) => (
            <p key={benefit} className="flex items-center gap-2 rounded-xl border border-[#2f2c79]/10 bg-white p-4">
              <CheckCircle2 className="h-4 w-4 text-[#2f2c79]" /> {benefit}
            </p>
          ))}
        </div>
      </section>
    </main>
  );
}

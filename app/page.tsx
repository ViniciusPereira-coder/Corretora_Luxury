import Link from "next/link";
import { ArrowRight, Building2, Heart, LineChart, MapPin } from "lucide-react";
import { properties, formatBRL } from "@/lib/properties";

const destinations = ["Rio de Janeiro", "São Paulo", "Florianópolis", "Balneário Camboriú"];

export default function HomePage() {
  return (
    <main className="min-h-screen text-[#1f1e38]">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#2f2c79] to-[#24215f] text-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 lg:grid-cols-2 lg:px-10">
          <div className="space-y-6">
            <p className="inline-flex rounded-full border border-[#e8c39e]/50 bg-[#e8c39e]/20 px-4 py-1 text-sm text-[#f7e4d0]">Nova plataforma imobiliária premium no Brasil</p>
            <h1 className="text-4xl font-semibold md:text-6xl">Tudo para comprar, comparar e investir em imóveis de alto padrão.</h1>
            <p className="max-w-xl text-[#d8d7f1]">Fluxo intuitivo estilo marketplace: busca inteligente, tour virtual, favoritos, comparação e simulação financeira em uma única experiência.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/imoveis" className="rounded-full bg-[#e8c39e] px-6 py-3 font-semibold text-[#2f2c79]">Explorar imóveis</Link>
              <Link href="/investimentos" className="rounded-full border border-white/30 px-6 py-3">Simular investimento</Link>
            </div>
          </div>
          <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur">
            <h2 className="text-lg font-semibold">Cidades em destaque</h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {destinations.map((city) => (
                <div key={city} className="rounded-xl bg-[#2a2766]/80 p-3 text-sm">
                  <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-[#e8c39e]" /> {city}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-14 lg:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          <article className="rounded-2xl border border-[#2f2c79]/10 bg-white p-6">
            <Building2 className="h-6 w-6 text-[#2f2c79]" />
            <h3 className="mt-3 font-semibold text-[#2f2c79]">Catálogo completo</h3>
            <p className="mt-2 text-sm text-[#5a5789]">Filtros avançados por bairro, preço, comodidades e perfil do imóvel.</p>
          </article>
          <article className="rounded-2xl border border-[#2f2c79]/10 bg-white p-6">
            <Heart className="h-6 w-6 text-[#2f2c79]" />
            <h3 className="mt-3 font-semibold text-[#2f2c79]">Favoritos salvos</h3>
            <p className="mt-2 text-sm text-[#5a5789]">Monte sua shortlist e volte depois sem perder seus imóveis preferidos.</p>
          </article>
          <article className="rounded-2xl border border-[#2f2c79]/10 bg-white p-6">
            <LineChart className="h-6 w-6 text-[#2f2c79]" />
            <h3 className="mt-3 font-semibold text-[#2f2c79]">Simulação financeira</h3>
            <p className="mt-2 text-sm text-[#5a5789]">Veja parcelas, valorização e ROI potencial antes de tomar decisão.</p>
          </article>
        </div>

        <div className="mt-10 rounded-3xl border border-[#2f2c79]/15 bg-white p-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-[#2f2c79]">Oportunidades em alta</h2>
            <Link href="/imoveis" className="inline-flex items-center gap-1 text-sm font-semibold text-[#2f2c79]">Ver todos <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {properties.slice(0, 3).map((property) => (
              <article key={property.id} className="overflow-hidden rounded-2xl border border-[#2f2c79]/10">
                <img src={property.image} alt={property.title} className="h-44 w-full object-cover" />
                <div className="p-4">
                  <h3 className="font-semibold text-[#2f2c79]">{property.title}</h3>
                  <p className="text-sm text-[#5a5789]">{property.location}</p>
                  <p className="mt-2 font-semibold text-[#2f2c79]">{formatBRL(property.price)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

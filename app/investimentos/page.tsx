import { TrendingUp } from "lucide-react";
import InvestmentCalculator from "@/components/InvestmentCalculator";
import { properties, formatBRL } from "@/lib/properties";

export default function InvestimentosPage() {
  const topRoi = [...properties].sort((a, b) => b.roi - a.roi).slice(0, 4);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-3xl border border-[#2f2c79]/15 bg-white p-6">
          <h1 className="text-3xl font-semibold text-[#2f2c79]">Simulador de investimento</h1>
          <p className="mt-2 text-[#5a5789]">Calcule entrada, financiamento e potencial de valorização em poucos cliques.</p>
          <div className="mt-6">
            <InvestmentCalculator />
          </div>
        </div>

        <div className="rounded-3xl border border-[#2f2c79]/15 bg-white p-6">
          <h2 className="text-xl font-semibold text-[#2f2c79]">Top oportunidades por ROI</h2>
          <div className="mt-4 space-y-3">
            {topRoi.map((property) => (
              <article key={property.id} className="rounded-xl border border-[#2f2c79]/10 bg-[#fbfaff] p-4">
                <p className="font-semibold text-[#2f2c79]">{property.title}</p>
                <p className="text-sm text-[#5a5789]">{property.location}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-[#2f2c79]">{formatBRL(property.price)}</span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-green-600"><TrendingUp className="h-4 w-4" /> {property.roi}% a.a.</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

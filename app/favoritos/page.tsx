"use client";

import Link from "next/link";
import { HeartOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { properties, formatBRL } from "@/lib/properties";
import { useFavorites } from "@/lib/useFavorites";

export default function FavoritosPage() {
  const { favorites, clearFavorites, isLoaded } = useFavorites();
  const favoriteProperties = properties.filter((property) => favorites.includes(property.id));

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-[#2f2c79]">Meus favoritos</h1>
        <Button variant="outline" className="border-[#2f2c79]/30 text-[#2f2c79]" onClick={clearFavorites}>
          <HeartOff className="mr-2 h-4 w-4" /> Limpar favoritos
        </Button>
      </div>

      {!isLoaded ? (
        <p className="mt-6 text-[#5a5789]">Carregando favoritos...</p>
      ) : favoriteProperties.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-[#2f2c79]/15 bg-white p-8 text-center">
          <p className="text-[#5a5789]">Você ainda não favoritou imóveis.</p>
          <Link href="/imoveis" className="mt-4 inline-block rounded-full bg-[#2f2c79] px-5 py-2 text-sm font-semibold text-white">
            Explorar imóveis
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {favoriteProperties.map((property) => (
            <article key={property.id} className="overflow-hidden rounded-2xl border border-[#2f2c79]/10 bg-white">
              <img src={property.image} alt={property.title} className="h-44 w-full object-cover" />
              <div className="p-4">
                <h2 className="font-semibold text-[#2f2c79]">{property.title}</h2>
                <p className="text-sm text-[#5a5789]">{property.location}</p>
                <p className="mt-2 font-semibold text-[#2f2c79]">{formatBRL(property.price)}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

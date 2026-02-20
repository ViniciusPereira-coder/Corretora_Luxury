"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, Heart, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { properties, formatBRL } from "@/lib/properties";
import { usePropertyFilters } from "@/lib/usePropertyFilters";
import { useFavorites } from "@/lib/useFavorites";
import PropertyModal from "@/components/PropertyModal";
import Toast from "@/components/Toast";

const allAmenities = Array.from(new Set(properties.flatMap((item) => item.amenities)));

export default function ImoveisPage() {
  const filters = usePropertyFilters(properties);
  const { favorites, isFavorite, toggleFavorite, isLoaded } = useFavorites();
  const [selectedPropertyId, setSelectedPropertyId] = useState<number | null>(null);
  const [toast, setToast] = useState<{ show: boolean; message: string; type: "success" | "error" | "warning" | "info" }>({
    show: false,
    message: "",
    type: "success",
  });

  const selectedProperty = useMemo(
    () => filters.filteredProperties.find((property) => property.id === selectedPropertyId) ?? null,
    [filters.filteredProperties, selectedPropertyId],
  );

  const openProperty = (id: number) => setSelectedPropertyId(id);

  const handleFavorite = (id: number, title: string) => {
    toggleFavorite(id);
    setToast({
      show: true,
      message: isFavorite(id) ? `${title} removido dos favoritos` : `${title} salvo nos favoritos`,
      type: "success",
    });
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">
      <section className="rounded-3xl border border-[#2f2c79]/15 bg-white p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-[#2f2c79]">Explorar imóveis</h1>
          <p className="text-sm text-[#5a5789]">{filters.resultsCount} resultados encontrados</p>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <Input
            placeholder="Busque por cidade ou bairro"
            value={filters.searchLocation}
            onChange={(e) => filters.setSearchLocation(e.target.value)}
            className="border-[#2f2c79]/15"
          />
          <select
            value={filters.propertyType}
            onChange={(e) => filters.setPropertyType(e.target.value)}
            className="rounded-md border border-[#2f2c79]/15 px-3"
          >
            <option value="all">Todos os tipos</option>
            <option value="cobertura">Cobertura</option>
            <option value="mansão">Mansão</option>
            <option value="apartamento">Apartamento</option>
            <option value="casa">Casa</option>
          </select>
          <Input
            type="number"
            placeholder="Mínimo m²"
            value={filters.minArea || ""}
            onChange={(e) => filters.setMinArea(Number(e.target.value || 0))}
            className="border-[#2f2c79]/15"
          />
          <Button onClick={filters.clearFilters} variant="outline" className="border-[#2f2c79]/30 text-[#2f2c79]">
            <SlidersHorizontal className="mr-2 h-4 w-4" /> Limpar filtros
          </Button>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <Input type="number" placeholder="Quartos mínimos" value={filters.minBedrooms || ""} onChange={(e) => filters.setMinBedrooms(Number(e.target.value || 0))} className="border-[#2f2c79]/15" />
          <Input type="number" placeholder="Banheiros mínimos" value={filters.minBathrooms || ""} onChange={(e) => filters.setMinBathrooms(Number(e.target.value || 0))} className="border-[#2f2c79]/15" />
          <Input type="number" placeholder="Preço máximo" value={filters.priceRange[1]} onChange={(e) => filters.setPriceRange([0, Number(e.target.value || 50_000_000)])} className="border-[#2f2c79]/15" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {allAmenities.map((amenity) => {
            const active = filters.selectedAmenities.includes(amenity);
            return (
              <button
                key={amenity}
                type="button"
                onClick={() => filters.toggleAmenity(amenity)}
                className={`rounded-full border px-3 py-1 text-sm ${active ? "border-[#2f2c79] bg-[#2f2c79] text-white" : "border-[#2f2c79]/20 text-[#2f2c79]"}`}
              >
                {amenity}
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filters.filteredProperties.map((property) => (
          <article key={property.id} className="overflow-hidden rounded-2xl border border-[#2f2c79]/10 bg-white">
            <img src={property.image} alt={property.title} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h2 className="text-xl font-semibold text-[#2f2c79]">{property.title}</h2>
              <p className="text-sm text-[#5a5789]">{property.location}</p>
              <p className="mt-2 text-sm text-[#5a5789]">{property.bedrooms} qts • {property.bathrooms} banh • {property.area}m²</p>
              <p className="mt-3 text-lg font-semibold text-[#2f2c79]">{formatBRL(property.price)}</p>
              <div className="mt-4 flex gap-2">
                <Button className="flex-1 bg-[#2f2c79] text-white hover:bg-[#25235e]" onClick={() => openProperty(property.id)}>
                  <Eye className="mr-2 h-4 w-4" /> Ver detalhes
                </Button>
                <Button variant="outline" className="border-[#2f2c79]/25 text-[#2f2c79]" onClick={() => handleFavorite(property.id, property.title)}>
                  <Heart className={`h-4 w-4 ${isFavorite(property.id) ? "fill-current" : ""}`} />
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {isLoaded && (
        <p className="mt-6 text-sm text-[#5a5789]">
          Favoritos salvos: <strong>{favorites.length}</strong>
        </p>
      )}

      <PropertyModal
        property={
          selectedProperty
            ? {
                ...selectedProperty,
                images: [selectedProperty.image],
              }
            : null
        }
        isOpen={Boolean(selectedProperty)}
        onClose={() => setSelectedPropertyId(null)}
        currency="BRL"
        formatPrice={(value) => formatBRL(value)}
        isFavorite={selectedProperty ? isFavorite(selectedProperty.id) : false}
        onToggleFavorite={() =>
          selectedProperty && handleFavorite(selectedProperty.id, selectedProperty.title)
        }
      />

      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />
    </main>
  );
}

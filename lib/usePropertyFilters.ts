"use client";

import { useState, useMemo } from "react";

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  featured: boolean;
  amenities: string[];
  description: string;
  virtualTour: boolean;
  tour360: boolean;
  roi: number;
}

export function usePropertyFilters(properties: Property[]) {
  const [searchLocation, setSearchLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [minBedrooms, setMinBedrooms] = useState(0);
  const [minBathrooms, setMinBathrooms] = useState(0);
  const [minArea, setMinArea] = useState(0);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      // Filtro de localização
      if (searchLocation && !property.location.toLowerCase().includes(searchLocation.toLowerCase())) {
        return false;
      }

      // Filtro de tipo
      if (propertyType !== "all" && property.type.toLowerCase() !== propertyType.toLowerCase()) {
        return false;
      }

      // Filtro de preço
      if (property.price < priceRange[0] || property.price > priceRange[1]) {
        return false;
      }

      // Filtro de comodidades
      if (selectedAmenities.length > 0) {
        const hasAllAmenities = selectedAmenities.every((amenity) =>
          property.amenities.includes(amenity)
        );
        if (!hasAllAmenities) {
          return false;
        }
      }

      // Filtro de quartos
      if (minBedrooms > 0 && property.bedrooms < minBedrooms) {
        return false;
      }

      // Filtro de banheiros
      if (minBathrooms > 0 && property.bathrooms < minBathrooms) {
        return false;
      }

      // Filtro de área
      if (minArea > 0 && property.area < minArea) {
        return false;
      }

      return true;
    });
  }, [
    properties,
    searchLocation,
    propertyType,
    priceRange,
    selectedAmenities,
    minBedrooms,
    minBathrooms,
    minArea,
  ]);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]
    );
  };

  const clearFilters = () => {
    setSearchLocation("");
    setPropertyType("all");
    setPriceRange([0, 50000000]);
    setSelectedAmenities([]);
    setMinBedrooms(0);
    setMinBathrooms(0);
    setMinArea(0);
  };

  const hasActiveFilters = 
    searchLocation !== "" ||
    propertyType !== "all" ||
    priceRange[0] !== 0 ||
    priceRange[1] !== 50000000 ||
    selectedAmenities.length > 0 ||
    minBedrooms > 0 ||
    minBathrooms > 0 ||
    minArea > 0;

  return {
    filteredProperties,
    searchLocation,
    setSearchLocation,
    propertyType,
    setPropertyType,
    priceRange,
    setPriceRange,
    selectedAmenities,
    toggleAmenity,
    minBedrooms,
    setMinBedrooms,
    minBathrooms,
    setMinBathrooms,
    minArea,
    setMinArea,
    clearFilters,
    hasActiveFilters,
    resultsCount: filteredProperties.length,
  };
}

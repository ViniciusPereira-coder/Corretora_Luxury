"use client";

import { useMemo, useState } from "react";
import type { Property } from "@/lib/properties";

export function usePropertyFilters(properties: Property[]) {
  const [searchLocation, setSearchLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50_000_000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [minBedrooms, setMinBedrooms] = useState(0);
  const [minBathrooms, setMinBathrooms] = useState(0);
  const [minArea, setMinArea] = useState(0);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      if (searchLocation && !property.location.toLowerCase().includes(searchLocation.toLowerCase())) return false;
      if (propertyType !== "all" && property.type.toLowerCase() !== propertyType.toLowerCase()) return false;
      if (property.price < priceRange[0] || property.price > priceRange[1]) return false;
      if (selectedAmenities.length > 0 && !selectedAmenities.every((amenity) => property.amenities.includes(amenity))) return false;
      if (minBedrooms > 0 && property.bedrooms < minBedrooms) return false;
      if (minBathrooms > 0 && property.bathrooms < minBathrooms) return false;
      if (minArea > 0 && property.area < minArea) return false;
      return true;
    });
  }, [properties, searchLocation, propertyType, priceRange, selectedAmenities, minBedrooms, minBathrooms, minArea]);

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities((prev) => (prev.includes(amenity) ? prev.filter((a) => a !== amenity) : [...prev, amenity]));
  };

  const clearFilters = () => {
    setSearchLocation("");
    setPropertyType("all");
    setPriceRange([0, 50_000_000]);
    setSelectedAmenities([]);
    setMinBedrooms(0);
    setMinBathrooms(0);
    setMinArea(0);
  };

  const hasActiveFilters =
    searchLocation !== "" ||
    propertyType !== "all" ||
    priceRange[0] !== 0 ||
    priceRange[1] !== 50_000_000 ||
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

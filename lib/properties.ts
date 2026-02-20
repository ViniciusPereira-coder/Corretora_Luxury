export type PropertyType = "Cobertura" | "Mansão" | "Apartamento" | "Casa";

export interface Property {
  id: number;
  title: string;
  location: string;
  district: string;
  city: string;
  state: string;
  type: PropertyType;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  featured: boolean;
  amenities: string[];
  description: string;
  virtualTour: boolean;
  tour360: boolean;
  roi: number;
  image: string;
}

export const properties: Property[] = [
  {
    id: 1,
    title: "Sky Penthouse Atlântica",
    location: "Ipanema, Rio de Janeiro",
    district: "Ipanema",
    city: "Rio de Janeiro",
    state: "RJ",
    type: "Cobertura",
    price: 21_900_000,
    bedrooms: 4,
    bathrooms: 6,
    area: 740,
    featured: true,
    amenities: ["Vista mar", "Piscina privativa", "Academia", "Concierge"],
    description: "Cobertura duplex com vista total do mar, automação e área social assinada.",
    virtualTour: true,
    tour360: true,
    roi: 14.8,
    image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 2,
    title: "Mansão Reserva Tijuca",
    location: "Barra da Tijuca, Rio de Janeiro",
    district: "Barra da Tijuca",
    city: "Rio de Janeiro",
    state: "RJ",
    type: "Mansão",
    price: 32_000_000,
    bedrooms: 7,
    bathrooms: 9,
    area: 1980,
    featured: true,
    amenities: ["Heliponto", "Cinema", "Segurança 24h", "Wine cellar"],
    description: "Casa de alto luxo em condomínio reservado com lazer completo e segurança premium.",
    virtualTour: true,
    tour360: true,
    roi: 16.8,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 3,
    title: "Apartamento Signature Leblon",
    location: "Leblon, Rio de Janeiro",
    district: "Leblon",
    city: "Rio de Janeiro",
    state: "RJ",
    type: "Apartamento",
    price: 12_500_000,
    bedrooms: 3,
    bathrooms: 4,
    area: 340,
    featured: false,
    amenities: ["Varanda gourmet", "Coworking", "Spa", "Beach service"],
    description: "Projeto contemporâneo com acabamento internacional e serviços exclusivos.",
    virtualTour: true,
    tour360: false,
    roi: 13.2,
    image: "https://images.unsplash.com/photo-1460317442991-0ec209397118?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 4,
    title: "Casa Floresta Urbana",
    location: "Jardim Botânico, Rio de Janeiro",
    district: "Jardim Botânico",
    city: "Rio de Janeiro",
    state: "RJ",
    type: "Casa",
    price: 16_400_000,
    bedrooms: 5,
    bathrooms: 7,
    area: 910,
    featured: true,
    amenities: ["Jardim tropical", "Automação", "Painéis solares", "Home office"],
    description: "Residência com integração total entre arquitetura autoral e natureza exuberante.",
    virtualTour: true,
    tour360: true,
    roi: 12.9,
    image: "https://images.unsplash.com/photo-1600607687644-c7f34b5063ec?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 5,
    title: "Villa Brava View",
    location: "Praia Brava, Itajaí",
    district: "Praia Brava",
    city: "Itajaí",
    state: "SC",
    type: "Casa",
    price: 8_900_000,
    bedrooms: 4,
    bathrooms: 5,
    area: 560,
    featured: false,
    amenities: ["Vista mar", "Clube privativo", "Piscina aquecida", "Smart home"],
    description: "Casa moderna para viver perto da praia com lifestyle premium e alta liquidez.",
    virtualTour: true,
    tour360: false,
    roi: 11.7,
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
  },
  {
    id: 6,
    title: "Penthouse Jardins Prime",
    location: "Jardins, São Paulo",
    district: "Jardins",
    city: "São Paulo",
    state: "SP",
    type: "Cobertura",
    price: 18_700_000,
    bedrooms: 4,
    bathrooms: 5,
    area: 480,
    featured: true,
    amenities: ["Rooftop", "Academia", "Segurança 24h", "Valet"],
    description: "Penthouse com rooftop privativo em um dos endereços mais valorizados do país.",
    virtualTour: true,
    tour360: true,
    roi: 15.1,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  },
];

export const formatBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(value);

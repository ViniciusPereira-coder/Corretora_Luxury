"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";
import {
  Search,
  MapPin,
  Bed,
  Bath,
  Square,
  Heart,
  Share2,
  Phone,
  Mail,
  Instagram,
  Linkedin,
  Play,
  Filter,
  X,
  Calendar,
  TrendingUp,
  Award,
  Shield,
  DollarSign,
  Home,
  Building2,
  Sparkles,
  Check,
  ArrowRight,
  Globe,
  MessageSquare,
  Star,
  Eye,
  Video,
  Camera,
  ChevronDown,
  Menu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import InvestmentCalculator from "@/components/InvestmentCalculator";
import PropertyModal from "@/components/PropertyModal";
import { useFavorites } from "@/lib/useFavorites";

type Currency = "BRL" | "USD" | "EUR";

export default function LuxuryRealEstateLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeProperty, setActiveProperty] = useState<number | null>(null);
  const [currency, setCurrency] = useState<Currency>("BRL");
  const [searchLocation, setSearchLocation] = useState("");
  const [propertyType, setPropertyType] = useState("all");
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const { favorites: favoriteProperties, toggleFavorite } = useFavorites();
  const priceRange: [number, number] = [0, 50000000];
  const currentYear = new Date().getFullYear();

  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  // Properties Data with detailed information
  const properties = [
    {
      id: 1,
      title: "Villa Moderna à Beira-Mar",
      location: "Barra da Tijuca, Rio de Janeiro",
      price: 15000000,
      priceUSD: 3000000,
      priceEUR: 2800000,
      bedrooms: 6,
      bathrooms: 8,
      area: 1200,
      type: "Villa",
      featured: true,
      amenities: ["Piscina", "Vista Mar", "Heliponto", "Spa", "Home Theater"],
      description: "Residência espetacular com design contemporâneo e acabamentos de altíssimo padrão",
      virtualTour: true,
      tour360: true,
      roi: 12.5,
    },
    {
      id: 2,
      title: "Penthouse Exclusivo Ipanema",
      location: "Ipanema, Rio de Janeiro",
      price: 22000000,
      priceUSD: 4400000,
      priceEUR: 4100000,
      bedrooms: 5,
      bathrooms: 7,
      area: 850,
      type: "Penthouse",
      featured: true,
      amenities: ["Vista Mar", "Piscina Privativa", "Spa", "Home Theater", "Adega Climatizada"],
      description: "Cobertura duplex com vista panorâmica incomparável do Oceano Atlântico",
      virtualTour: true,
      tour360: true,
      roi: 15.2,
    },
    {
      id: 3,
      title: "Mansão Colonial Jardim Botânico",
      location: "Jardim Botânico, Rio de Janeiro",
      price: 28000000,
      priceUSD: 5600000,
      priceEUR: 5200000,
      bedrooms: 8,
      bathrooms: 10,
      area: 2500,
      type: "Mansion",
      featured: true,
      amenities: ["Jardim Privativo", "Piscina", "Quadra Tênis", "Spa", "Home Theater", "Heliponto"],
      description: "Propriedade histórica totalmente renovada com tecnologia de ponta",
      virtualTour: true,
      tour360: true,
      roi: 10.8,
    },
    {
      id: 4,
      title: "Apartamento Design Leblon",
      location: "Leblon, Rio de Janeiro",
      price: 12000000,
      priceUSD: 2400000,
      priceEUR: 2200000,
      bedrooms: 4,
      bathrooms: 5,
      area: 450,
      type: "Apartment",
      featured: false,
      amenities: ["Vista Mar", "Varanda Gourmet", "Home Theater", "Automação Completa"],
      description: "Apartamento alto padrão com projeto assinado por arquiteto renomado",
      virtualTour: true,
      tour360: false,
      roi: 13.5,
    },
    {
      id: 5,
      title: "Casa Contemporânea São Conrado",
      location: "São Conrado, Rio de Janeiro",
      price: 18000000,
      priceUSD: 3600000,
      priceEUR: 3350000,
      bedrooms: 7,
      bathrooms: 9,
      area: 1800,
      type: "House",
      featured: false,
      amenities: ["Vista Mar", "Piscina Infinity", "Spa", "Home Theater", "Academia", "Sauna"],
      description: "Residência com arquitetura minimalista e integração total com a natureza",
      virtualTour: true,
      tour360: true,
      roi: 11.9,
    },
    {
      id: 6,
      title: "Cobertura Lagoa Rodrigo de Freitas",
      location: "Lagoa, Rio de Janeiro",
      price: 16500000,
      priceUSD: 3300000,
      priceEUR: 3070000,
      bedrooms: 5,
      bathrooms: 6,
      area: 680,
      type: "Penthouse",
      featured: false,
      amenities: ["Vista Lagoa", "Piscina", "Home Theater", "Churrasqueira Gourmet"],
      description: "Cobertura triplex com vista deslumbrante da Lagoa e Cristo Redentor",
      virtualTour: true,
      tour360: true,
      roi: 14.1,
    },
  ];

  const amenitiesList = [
    "Piscina",
    "Vista Mar",
    "Heliponto",
    "Spa",
    "Home Theater",
    "Quadra Tênis",
    "Academia",
    "Sauna",
    "Adega Climatizada",
    "Varanda Gourmet",
    "Automação Completa",
  ];

  const formatPrice = (price: number, curr: string) => {
    const safeCurrency: Currency =
      curr === "USD" || curr === "EUR" ? curr : "BRL";
    const prices: Record<Currency, number> = {
      BRL: price,
      USD: price / 5,
      EUR: price / 5.4,
    };

    const symbols: Record<Currency, string> = {
      BRL: "R$",
      USD: "$",
      EUR: "€",
    };

    return `${symbols[safeCurrency]} ${(prices[safeCurrency] / 1000000).toFixed(2)}M`;
  };

  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity) ? prev.filter(a => a !== amenity) : [...prev, amenity]
    );
  };

  const filteredProperties = properties.filter(property => {
    const priceInBRL = property.price;
    const matchesPrice = priceInBRL >= priceRange[0] && priceInBRL <= priceRange[1];
    const matchesAmenities = selectedAmenities.length === 0 ||
      selectedAmenities.every(amenity => property.amenities.includes(amenity));
    const matchesLocation =
      searchLocation.trim() === "" ||
      property.location.toLowerCase().includes(searchLocation.trim().toLowerCase());
    const matchesType =
      propertyType === "all" || property.type.toLowerCase() === propertyType.toLowerCase();

    return matchesPrice && matchesAmenities && matchesLocation && matchesType;
  });
  const selectedProperty = properties.find((property) => property.id === activeProperty) ?? null;

  const scrollToProperties = () => {
    document.getElementById("properties")?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "smooth";
    return () => {
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background font-sans antialiased">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-xl"
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-[#C9A96E] to-[#8B7355]">
                <Home className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="font-serif text-xl font-bold text-foreground">Luxury Living</h1>
                <p className="text-xs text-muted-foreground">Excelência em Imóveis</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden space-x-8 lg:flex">
              <a href="#properties" className="text-sm font-medium text-foreground transition-colors hover:text-[#C9A96E]">
                Propriedades
              </a>
              <a href="#services" className="text-sm font-medium text-foreground transition-colors hover:text-[#C9A96E]">
                Serviços
              </a>
              <a href="#about" className="text-sm font-medium text-foreground transition-colors hover:text-[#C9A96E]">
                Sobre
              </a>
              <a href="#contact" className="text-sm font-medium text-foreground transition-colors hover:text-[#C9A96E]">
                Contato
              </a>
            </nav>

            {/* CTA Buttons */}
            <div className="hidden items-center space-x-4 lg:flex">
              <Button variant="outline" className="border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-white">
                <Phone className="mr-2 h-4 w-4" />
                (21) 99999-9999
              </Button>
              <Button className="bg-gradient-to-r from-[#C9A96E] to-[#8B7355] text-white hover:opacity-90">
                Agendar Visita
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Fechar menu principal" : "Abrir menu principal"}
              className="lg:hidden"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden lg:hidden"
              >
                <div className="space-y-4 py-6">
                  <a href="#properties" className="block text-sm font-medium">Propriedades</a>
                  <a href="#services" className="block text-sm font-medium">Serviços</a>
                  <a href="#about" className="block text-sm font-medium">Sobre</a>
                  <a href="#contact" className="block text-sm font-medium">Contato</a>
                  <Button className="w-full bg-gradient-to-r from-[#C9A96E] to-[#8B7355]">
                    Agendar Visita
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background Placeholder */}
        <motion.div
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60" />
          <Image
            src="https://placeholder-image-service.onrender.com/image/1920x1080?prompt=Luxurious modern waterfront villa with infinity pool at sunset, cinematic view, dramatic lighting, ultra-wide angle&id=f1d025b8-c95a-4326-b99a-fb6dc71a38ec&customer_id=cus_TDIdkXrkPpAPp4"
            alt="Luxurious modern waterfront villa with infinity pool at golden hour sunset, aerial cinematic view with dramatic lighting"
            fill
            priority
            sizes="100vw"
            className="h-full w-full object-cover"
          />
        </motion.div>

        {/* Hero Content */}
        <div className="relative flex h-full items-center justify-center">
          <div className="container mx-auto px-4 text-center sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-6 inline-flex items-center space-x-2 rounded-full border border-[#C9A96E]/30 bg-black/30 px-4 py-2 backdrop-blur-sm"
              >
                <Sparkles className="h-4 w-4 text-[#C9A96E]" />
                <span className="text-sm text-white">Imóveis de Prestígio no Rio de Janeiro</span>
              </motion.div>

              <h1 className="mb-6 font-serif text-5xl font-light leading-tight text-white sm:text-6xl lg:text-7xl">
                Onde Excelência
                <br />
                <span className="bg-gradient-to-r from-[#C9A96E] to-[#D4AF37] bg-clip-text font-bold text-transparent">
                  Encontra Morada
                </span>
              </h1>

              <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-200 sm:text-xl">
                Descubra propriedades exclusivas que redefinem o conceito de luxo e sofisticação
              </p>

              <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="group h-14 bg-gradient-to-r from-[#C9A96E] to-[#8B7355] px-8 text-lg text-white hover:opacity-90"
                >
                  Agende uma Visita Exclusiva
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="group h-14 border-2 border-white/30 bg-white/10 px-8 text-lg text-white backdrop-blur-sm hover:bg-white/20"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Assistir Tour Virtual
                </Button>
              </div>

              {/* Scroll Indicator */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
              >
                <ChevronDown className="h-8 w-8 text-white/60" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Advanced Filter Section */}
      <section className="relative -mt-20 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/40 bg-card/95 p-8 shadow-2xl backdrop-blur-xl"
          >
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-foreground">Encontre Sua Propriedade Ideal</h3>
              <Button
                variant="outline"
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="lg:hidden"
              >
                <Filter className="mr-2 h-4 w-4" />
                Filtros
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
              {/* Location Search */}
              <div className="lg:col-span-2">
                <Label htmlFor="location" className="mb-2 block text-sm font-medium">
                  Localização
                </Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    id="location"
                    value={searchLocation}
                    onChange={(event) => setSearchLocation(event.target.value)}
                    placeholder="Rio de Janeiro, Bairro..."
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div>
                <Label htmlFor="type" className="mb-2 block text-sm font-medium">
                  Tipo
                </Label>
                <Select value={propertyType} onValueChange={setPropertyType}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="villa">Villa</SelectItem>
                    <SelectItem value="penthouse">Penthouse</SelectItem>
                    <SelectItem value="mansion">Mansão</SelectItem>
                    <SelectItem value="apartment">Apartamento</SelectItem>
                    <SelectItem value="house">Casa</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Currency Selector */}
              <div>
                <Label htmlFor="currency" className="mb-2 block text-sm font-medium">
                  Moeda
                </Label>
                <Select value={currency} onValueChange={setCurrency}>
                  <SelectTrigger id="currency">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="BRL">BRL (R$)</SelectItem>
                    <SelectItem value="USD">USD ($)</SelectItem>
                    <SelectItem value="EUR">EUR (€)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <Button
                  type="button"
                  onClick={scrollToProperties}
                  className="w-full bg-gradient-to-r from-[#C9A96E] to-[#8B7355] text-white hover:opacity-90"
                >
                  <Search className="mr-2 h-4 w-4" />
                  Buscar
                </Button>
              </div>
            </div>

            {/* Advanced Filters */}
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              className={`mt-6 border-t border-border pt-6 ${isFilterOpen ? "block" : "hidden lg:block"}`}
            >
              <h4 className="mb-4 text-sm font-semibold">Comodidades</h4>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {amenitiesList.map((amenity) => (
                  <button
                    type="button"
                    key={amenity}
                    onClick={() => toggleAmenity(amenity)}
                    aria-pressed={selectedAmenities.includes(amenity)}
                    className={`rounded-lg border px-4 py-2 text-sm transition-all ${
                      selectedAmenities.includes(amenity)
                        ? "border-[#C9A96E] bg-[#C9A96E]/10 text-[#C9A96E]"
                        : "border-border hover:border-[#C9A96E]/50"
                    }`}
                  >
                    {amenity}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties Grid */}
      <section id="properties" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                Propriedades em Destaque
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Seleção exclusiva das mais impressionantes propriedades de luxo do Rio de Janeiro
              </p>
            </motion.div>
          </div>

          {filteredProperties.length === 0 ? (
            <Card className="border-dashed border-border/60 bg-card/50">
              <CardContent className="py-12 text-center">
                <p className="text-lg font-semibold text-foreground">Nenhuma propriedade encontrada</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Ajuste os filtros para visualizar mais resultados.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property, index) => (
                <motion.div
                  key={property.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative"
                >
                  <Card className="overflow-hidden border-border/40 bg-card transition-shadow hover:shadow-2xl">
                    {/* Property Image */}
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={`https://placeholder-image-service.onrender.com/image/800x600?prompt=Luxury ${property.type} real estate interior with modern design, high-end finishes, and elegant furnishings in ${property.location}&id=f1d025b8-c95a-4326-b99a-fb6dc71a38ec&customer_id=cus_TDIdkXrkPpAPp4`}
                        alt={`Luxury ${property.type} showcasing modern architecture and high-end interior design in ${property.location} Rio de Janeiro`}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />

                      {/* Overlay Badges */}
                      <div className="absolute left-4 top-4 flex gap-2">
                        {property.featured && (
                          <span className="rounded-full bg-gradient-to-r from-[#C9A96E] to-[#D4AF37] px-3 py-1 text-xs font-semibold text-white">
                            Destaque
                          </span>
                        )}
                        {property.virtualTour && (
                          <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                            <Video className="mr-1 inline-block h-3 w-3" />
                            Tour Virtual
                          </span>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="absolute right-4 top-4 flex flex-col gap-2">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => toggleFavorite(property.id)}
                          aria-label={`Favoritar ${property.title}`}
                          aria-pressed={favoriteProperties.includes(property.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-white"
                        >
                          <Heart
                            className={`h-5 w-5 ${
                              favoriteProperties.includes(property.id)
                                ? "fill-red-500 text-red-500"
                                : "text-gray-600"
                            }`}
                          />
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => {
                            const shareData = {
                              title: property.title,
                              text: `${property.title} - ${property.location}`,
                              url: window.location.href,
                            };

                            if (navigator.share) {
                              navigator.share(shareData).catch(() => undefined);
                              return;
                            }

                            navigator.clipboard
                              ?.writeText(`${property.title} - ${window.location.href}`)
                              .catch(() => undefined);
                          }}
                          aria-label={`Compartilhar ${property.title}`}
                          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-white"
                        >
                          <Share2 className="h-5 w-5 text-gray-600" />
                        </motion.button>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      {/* Price */}
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-[#C9A96E]">
                          {formatPrice(property.price, currency)}
                        </span>
                        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>ROI: {property.roi}% ao ano</span>
                        </div>
                      </div>

                      {/* Title & Location */}
                      <h3 className="mb-2 font-serif text-xl font-bold text-foreground">
                        {property.title}
                      </h3>
                      <p className="mb-4 flex items-center text-sm text-muted-foreground">
                        <MapPin className="mr-1 h-4 w-4" />
                        {property.location}
                      </p>

                      {/* Property Stats */}
                      <div className="mb-4 flex items-center gap-4 border-t border-border pt-4 text-sm">
                        <div className="flex items-center gap-1">
                          <Bed className="h-4 w-4 text-muted-foreground" />
                          <span>{property.bedrooms}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bath className="h-4 w-4 text-muted-foreground" />
                          <span>{property.bathrooms}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Square className="h-4 w-4 text-muted-foreground" />
                          <span>{property.area}m²</span>
                        </div>
                      </div>

                      {/* Amenities */}
                      <div className="mb-4 flex flex-wrap gap-2">
                        {property.amenities.slice(0, 3).map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-full bg-muted px-3 py-1 text-xs text-foreground"
                          >
                            {amenity}
                          </span>
                        ))}
                        {property.amenities.length > 3 && (
                          <span className="rounded-full bg-muted px-3 py-1 text-xs text-foreground">
                            +{property.amenities.length - 3}
                          </span>
                        )}
                      </div>

                      {/* CTA Buttons */}
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          onClick={() => setActiveProperty(property.id)}
                          className="flex-1 bg-gradient-to-r from-[#C9A96E] to-[#8B7355] text-white hover:opacity-90"
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          Ver Detalhes
                        </Button>
                        {property.tour360 && (
                          <Button
                            type="button"
                            variant="outline"
                            aria-label={`Abrir tour 360 de ${property.title}`}
                            className="border-[#C9A96E] text-[#C9A96E]"
                          >
                            <Camera className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {filteredProperties.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mt-12 text-center"
            >
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-white"
              >
                Ver Mais Propriedades
                <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                Serviços Exclusivos
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Atendimento personalizado e soluções completas para seu investimento imobiliário
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Camera,
                title: "Tour Virtual 360°",
                description: "Explore propriedades com tecnologia de realidade virtual imersiva",
                color: "from-blue-500 to-cyan-500",
              },
              {
                icon: DollarSign,
                title: "Consultoria Financeira",
                description: "Análise completa de investimento e projeções de rentabilidade",
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: Shield,
                title: "Assessoria Jurídica",
                description: "Suporte legal completo em todas as etapas da transação",
                color: "from-purple-500 to-pink-500",
              },
              {
                icon: Award,
                title: "Atendimento Premium",
                description: "Acompanhamento personalizado com corretor dedicado",
                color: "from-orange-500 to-red-500",
              },
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <Card className="h-full border-border/40 bg-card transition-shadow hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className={`mb-4 inline-flex rounded-lg bg-gradient-to-br ${service.color} p-3`}>
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                    <h3 className="mb-2 text-xl font-bold text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                Sobre a Luxury Living
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
                Atuamos no mercado de alto padrão com curadoria rigorosa, atendimento consultivo e foco total na segurança do investimento.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              { icon: Building2, value: "15+", label: "Anos de Mercado" },
              { icon: Home, value: "350+", label: "Negócios Fechados" },
              { icon: Award, value: "98%", label: "Clientes Satisfeitos" },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="border-border/40 bg-card">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-[#C9A96E] to-[#8B7355] text-white">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div className="text-3xl font-bold text-foreground">{item.value}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{item.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Calculator Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            {/* Calculator */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">
                Calculadora de Investimento
              </h2>
              <InvestmentCalculator />
            </motion.div>

            {/* Why Invest */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-6 font-serif text-3xl font-bold text-foreground">
                Por Que Investir em Imóveis de Luxo?
              </h2>
              <div className="space-y-4">
                {[
                  {
                    title: "Valorização Constante",
                    description: "Propriedades premium no Rio de Janeiro têm histórico de valorização acima da média",
                  },
                  {
                    title: "Renda Passiva",
                    description: "Potencial de aluguel de curta temporada com retornos expressivos",
                  },
                  {
                    title: "Patrimônio Seguro",
                    description: "Investimento tangível e protegido contra inflação",
                  },
                  {
                    title: "Exclusividade",
                    description: "Acesso a propriedades únicas em localizações privilegiadas",
                  },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-border/40 bg-card transition-colors hover:bg-muted/30">
                      <CardContent className="flex items-start gap-4 p-6">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#C9A96E] to-[#8B7355]">
                          <Check className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="mb-1 font-semibold text-foreground">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="mb-4 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                O Que Nossos Clientes Dizem
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Experiências reais de quem confiou em nosso expertise
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                name: "Carlos Eduardo Silva",
                role: "Empresário",
                content: "Encontrei minha cobertura dos sonhos em Ipanema. O atendimento foi impecável e todo o processo foi conduzido com máxima profissionalidade.",
                rating: 5,
              },
              {
                name: "Mariana Costa",
                role: "Investidora",
                content: "A consultoria financeira foi fundamental para tomar a decisão certa. Hoje meu imóvel já valorizou 18% em apenas 2 anos.",
                rating: 5,
              },
              {
                name: "Roberto Almeida",
                role: "CEO",
                content: "O tour virtual 360° me permitiu conhecer diversas propriedades sem sair de São Paulo. Tecnologia e atendimento de primeiro mundo.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-border/40 bg-card">
                  <CardContent className="p-6">
                    <div className="mb-4 flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-[#C9A96E] text-[#C9A96E]" />
                      ))}
                    </div>
                    <blockquote className="mb-6 leading-relaxed text-foreground">
                      "{testimonial.content}"
                    </blockquote>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#C9A96E] to-[#8B7355] text-white">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          <Image
            src="https://placeholder-image-service.onrender.com/image/1920x600?prompt=Luxury Rio de Janeiro skyline at dusk with Sugarloaf Mountain and Christ the Redeemer, panoramic cityscape view&id=f1d025b8-c95a-4326-b99a-fb6dc71a38ec&customer_id=cus_TDIdkXrkPpAPp4"
            alt="Panoramic view of Rio de Janeiro luxury skyline at golden hour with Sugarloaf Mountain and Christ the Redeemer statue"
            fill
            sizes="100vw"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60" />
        </div>

        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="mb-6 font-serif text-4xl font-bold text-white sm:text-5xl">
              Pronto Para Encontrar Sua Propriedade dos Sonhos?
            </h2>
            <p className="mb-8 text-xl text-gray-200">
              Agende uma consulta exclusiva com nossos especialistas e descubra as melhores oportunidades do mercado de luxo
            </p>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-14 bg-gradient-to-r from-[#C9A96E] to-[#8B7355] px-8 text-lg text-white hover:opacity-90"
              >
                <Calendar className="mr-2 h-5 w-5" />
                Agendar Consulta
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-14 border-2 border-white bg-transparent px-8 text-lg text-white hover:bg-white/10"
              >
                <Phone className="mr-2 h-5 w-5" />
                (21) 99999-9999
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="border-t border-border bg-card">
        <div className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Company Info */}
            <div>
              <div className="mb-4 flex items-center space-x-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-[#C9A96E] to-[#8B7355]">
                  <Home className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-foreground">Luxury Living</h3>
                </div>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">
                Especialistas em imóveis de luxo no Rio de Janeiro desde 2010. Excelência, confiança e resultados extraordinários.
              </p>
              <div className="flex space-x-3">
                <a href="#" aria-label="Instagram Luxury Living" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" aria-label="LinkedIn Luxury Living" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Website Luxury Living" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">
                  <Globe className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#properties" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Propriedades</a></li>
                <li><a href="#services" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Serviços</a></li>
                <li><a href="#about" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Sobre Nós</a></li>
                <li><a href="#contact" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Contato</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Serviços</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Compra</a></li>
                <li><a href="#" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Venda</a></li>
                <li><a href="#" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Aluguel</a></li>
                <li><a href="#" className="text-muted-foreground transition-colors hover:text-[#C9A96E]">Consultoria</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="mb-4 font-semibold text-foreground">Contato</h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A96E]" />
                  <span className="text-muted-foreground">(21) 99999-9999</span>
                </li>
                <li className="flex items-start gap-2">
                  <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A96E]" />
                  <span className="text-muted-foreground">contato@luxuryliving.com.br</span>
                </li>
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A96E]" />
                  <span className="text-muted-foreground">Av. Atlântica, 1234 - Copacabana, Rio de Janeiro - RJ</span>
                </li>
                <li className="flex items-start gap-2">
                  <MessageSquare className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#C9A96E]" />
                  <span className="text-muted-foreground">WhatsApp: (21) 99999-9999</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between border-t border-border pt-8 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Luxury Living. Todos os direitos reservados.
            </p>
            <div className="mt-4 flex space-x-6 sm:mt-0">
              <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-[#C9A96E]">
                Política de Privacidade
              </a>
              <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-[#C9A96E]">
                Termos de Uso
              </a>
              <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-[#C9A96E]">
                CRECI: 12345-J
              </a>
            </div>
          </div>
        </div>
      </footer>

      <PropertyModal
        property={selectedProperty}
        isOpen={selectedProperty !== null}
        onClose={() => setActiveProperty(null)}
        currency={currency}
        formatPrice={formatPrice}
        isFavorite={selectedProperty ? favoriteProperties.includes(selectedProperty.id) : false}
        onToggleFavorite={() => {
          if (selectedProperty) {
            toggleFavorite(selectedProperty.id);
          }
        }}
      />

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/5521999999999"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Conversar no WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-2xl transition-colors hover:bg-green-600"
      >
        <MessageSquare className="h-6 w-6" />
      </motion.a>
    </div>
  );
}

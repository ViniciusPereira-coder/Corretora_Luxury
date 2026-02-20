"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X, MapPin, Bed, Bath, Square, Calendar, TrendingUp, Heart, Share2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  amenities: string[];
  description: string;
  virtualTour: boolean;
  tour360: boolean;
  roi: number;
  images?: string[];
}

interface PropertyModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
  currency: string;
  formatPrice: (price: number, currency: string) => string;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export default function PropertyModal({
  property,
  isOpen,
  onClose,
  currency,
  formatPrice,
  isFavorite,
  onToggleFavorite,
}: PropertyModalProps) {
  if (!property) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 z-50 overflow-auto rounded-2xl bg-background shadow-2xl md:inset-8 lg:inset-16"
          >
            <div className="relative">
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes da propriedade"
                className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm transition-colors hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Image Gallery */}
              <div className="relative h-[300px] md:h-[400px]">
                <Image
                  src={`https://placeholder-image-service.onrender.com/image/1200x600?prompt=Luxury ${property.type} real estate ${property.location}&id=f1d025b8-c95a-4326-b99a-fb6dc71a38ec&customer_id=cus_TDIdkXrkPpAPp4`}
                  alt={property.title}
                  fill
                  sizes="100vw"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                
                {/* Property Title Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h2 className="mb-2 font-serif text-3xl font-bold">{property.title}</h2>
                  <p className="flex items-center text-lg">
                    <MapPin className="mr-2 h-5 w-5" />
                    {property.location}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                  {/* Main Info */}
                  <div className="lg:col-span-2">
                    {/* Price and Actions */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-4xl font-bold text-[#C9A96E]">
                          {formatPrice(property.price, currency)}
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                          <TrendingUp className="h-4 w-4 text-green-500" />
                          <span>ROI: {property.roi}% ao ano</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={onToggleFavorite}
                          aria-label={`Favoritar ${property.title}`}
                          aria-pressed={isFavorite}
                          className={isFavorite ? "border-red-500 text-red-500" : ""}
                        >
                          <Heart className={`h-5 w-5 ${isFavorite ? "fill-red-500" : ""}`} />
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          aria-label={`Compartilhar ${property.title}`}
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
                        >
                          <Share2 className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="mb-6 grid grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="flex items-center gap-3 p-4">
                          <Bed className="h-8 w-8 text-[#C9A96E]" />
                          <div>
                            <div className="text-2xl font-bold">{property.bedrooms}</div>
                            <div className="text-sm text-muted-foreground">Quartos</div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="flex items-center gap-3 p-4">
                          <Bath className="h-8 w-8 text-[#C9A96E]" />
                          <div>
                            <div className="text-2xl font-bold">{property.bathrooms}</div>
                            <div className="text-sm text-muted-foreground">Banheiros</div>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="flex items-center gap-3 p-4">
                          <Square className="h-8 w-8 text-[#C9A96E]" />
                          <div>
                            <div className="text-2xl font-bold">{property.area}</div>
                            <div className="text-sm text-muted-foreground">m²</div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Description */}
                    <div className="mb-6">
                      <h3 className="mb-3 text-xl font-bold">Sobre o Imóvel</h3>
                      <p className="leading-relaxed text-muted-foreground">{property.description}</p>
                    </div>

                    {/* Amenities */}
                    <div>
                      <h3 className="mb-3 text-xl font-bold">Comodidades</h3>
                      <div className="flex flex-wrap gap-2">
                        {property.amenities.map((amenity) => (
                          <span
                            key={amenity}
                            className="rounded-full border border-[#C9A96E] bg-[#C9A96E]/10 px-4 py-2 text-sm text-[#C9A96E]"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <div>
                    <Card className="sticky top-4">
                      <CardContent className="p-6">
                        <h3 className="mb-4 text-xl font-bold">Agende uma Visita</h3>
                        <form
                          className="space-y-4"
                          onSubmit={(event) => {
                            event.preventDefault();
                          }}
                        >
                          <div>
                            <input
                              type="text"
                              placeholder="Seu Nome"
                              className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:border-[#C9A96E] focus:outline-none"
                            />
                          </div>
                          <div>
                            <input
                              type="email"
                              placeholder="Seu E-mail"
                              className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:border-[#C9A96E] focus:outline-none"
                            />
                          </div>
                          <div>
                            <input
                              type="tel"
                              placeholder="Seu Telefone"
                              className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:border-[#C9A96E] focus:outline-none"
                            />
                          </div>
                          <div>
                            <textarea
                              placeholder="Mensagem (opcional)"
                              rows={3}
                              className="w-full rounded-lg border border-border bg-background px-4 py-2 focus:border-[#C9A96E] focus:outline-none"
                            />
                          </div>
                          <Button type="submit" className="w-full bg-gradient-to-r from-[#C9A96E] to-[#8B7355] text-white hover:opacity-90">
                            <Calendar className="mr-2 h-4 w-4" />
                            Agendar Visita
                          </Button>
                          <Button type="button" variant="outline" className="w-full">
                            <Phone className="mr-2 h-4 w-4" />
                            Ligar Agora
                          </Button>
                        </form>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

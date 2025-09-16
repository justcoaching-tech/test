import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const PartnersCarousel = () => {
  const partners = [
    {
      name: "CHU Bordeaux",
      logo: "/lovable-uploads/770ef45b-e247-4807-8a47-773ea94f2762.png",
      alt: "Centre Hospitalier Universitaire Bordeaux",
    },
    {
      name: "Département des Alpes-Maritimes",
      logo: "/lovable-uploads/f9dbdb85-7a7d-4c2a-bfc2-ca3bdaa7dbc7.png",
      alt: "Département des Alpes-Maritimes",
    },
    {
      name: "ES13",
      logo: "/lovable-uploads/def2a28e-e310-407a-89c0-0837e6be18c3.png",
      alt: "ES13 - L'expert des loisirs",
    },
    {
      name: "Grenoble Alpes Métropole",
      logo: "/lovable-uploads/900783b6-fedb-4cce-b179-b0f09f1f12b6.png",
      alt: "Grenoble Alpes Métropole",
    },
    {
      name: "Maisons du Bel Âge",
      logo: "/lovable-uploads/07a54fb1-c1a6-4e53-bc5b-51ab8c24b4f0.png",
      alt: "Maisons du Bel Âge",
    },
    {
      name: "Ville de Paris",
      logo: "/lovable-uploads/6f14a66c-bdb5-4ff3-b782-1f3a2412ce29.png",
      alt: "Ville de Paris",
    },
    {
      name: "Maison Sport Santé des Pyrénées Béarnaises",
      logo: "/lovable-uploads/39aa7950-5c00-4df9-ad7d-e10d776d511c.png",
      alt: "Maison Sport Santé des Pyrénées Béarnaises",
    },
    {
      name: "Maisons Sport Santé Hérouville Saint-Clair",
      logo: "/lovable-uploads/5968c26a-2389-4c9a-92db-43d8ea2aa32c.png",
      alt: "Maisons Sport Santé EnVie d'Activité Hérouville Saint-Clair",
    },
    {
      name: "Maisons Sport Santé EnVie d'Activité",
      logo: "/lovable-uploads/66ce9d9b-dda7-4c2d-9adf-6c0102463aea.png",
      alt: "Maisons Sport Santé EnVie d'Activité",
    },
  ];

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true })
  );

  return (
    <section className="py-16 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Nos Partenaires
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nous collaborons avec des institutions de confiance pour offrir les
            meilleurs services d'activité physique adaptée.
          </p>
        </div>

        <Carousel
          plugins={[plugin.current]}
          className="w-full max-w-5xl mx-auto"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
          opts={{
            align: "start",
            loop: true,
          }}
          carouselName="Partenaires"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {partners.map((partner, index) => (
              <CarouselItem
                key={index}
                className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4"
              >
                <div className="flex items-center justify-center p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 h-40">
                  <img
                    src={partner.logo}
                    alt={partner.alt}
                    className="max-w-full max-h-full object-contain transition-all duration-300"
                    style={{
                      width: "auto",
                      height: "auto",
                      maxWidth: "150px",
                      maxHeight: "100px",
                    }}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default PartnersCarousel;

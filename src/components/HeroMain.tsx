import { ArrowRight } from "lucide-react";
import { useState } from "react";
import ContactForm from "./ContactForm";
import useGTM from "@/hooks/use-gtm";

const HeroMain = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const { trackCTA } = useGTM();

  const openContactForm = () => {
    trackCTA("Nous contacter");

    setIsContactFormOpen(true);
  };

  const handleDiscoverMethod = () => {
    trackCTA("Découvrir notre méthode");
  };

  return (
    <section
      id="accueil"
      className="pt-16 relative min-h-[70vh] flex items-center overflow-hidden"
    >
      {/* Image de fond */}
      <div className="absolute inset-0 z-0">
        <img
          src="/lovable-uploads/d0906c18-be46-45c3-b87e-ff06a36e8b55.png"
          alt="Groupe diversifié pratiquant des activités physiques adaptées"
          className="w-full h-full object-cover"
        />
        {/* Overlay violet/bleu nuit avec opacité à 50% */}
        <div className="absolute inset-0 bg-gradient-to-br from-gradient-from/50 via-gradient-via/50 to-gradient-to/50"></div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1
                className="text-4xl md:text-6xl font-bold text-white leading-tight"
                style={{ textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)" }}
              >
                Éduquer pour bouger,
                <span className="block font-marker">
                  rendons le mouvement accessible
                </span>
              </h1>
              <p
                className="text-xl text-white/90 max-w-3xl mx-auto"
                style={{ textShadow: "1px 1px 3px rgba(0, 0, 0, 0.7)" }}
              >
                EDUCAPA accompagne particuliers, entreprises et collectivités
                dans l'intégration d'une pratique physique adaptée aux besoins
                spécifiques de chacun.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={openContactForm}
                className="bg-white text-primary px-8 py-4 rounded-lg hover:bg-white/90 transition-all duration-300 flex items-center justify-center gap-2 group font-medium"
              >
                Nous contacter
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="/notre-methode"
                onClick={handleDiscoverMethod}
                className="border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-primary transition-all duration-300 font-medium"
              >
                Découvrir notre méthode
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Form Modal */}
      <ContactForm
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
      />
    </section>
  );
};

export default HeroMain;

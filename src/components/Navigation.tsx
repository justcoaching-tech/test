import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import ContactForm from "./ContactForm";
import useGTM from "@/hooks/use-gtm";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const navigate = useNavigate();
  const { trackCTA } = useGTM();

  const scrollToSection = (sectionId: string) => {
    // Si nous ne sommes pas sur la page d'accueil, naviguer vers elle d'abord
    if (window.location.pathname !== "/") {
      navigate("/", { replace: true });
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
    setIsOpen(false);
  };

  const yolo = () => {
    navigate("/mentions-legales");
  };

  const navigateToPage = (path: string) => {
    navigate(path);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  const openContactForm = () => {
    trackCTA("Contact");
    setIsContactFormOpen(true);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a
                onClick={() => navigate("/")}
                className="text-2xl font-bold font-marker bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to bg-clip-text text-transparent hover:opacity-80 transition-opacity cursor-pointer"
              >
                <img
                  src="/images/logo/logo-jc-educapa.png"
                  alt="EDUCAPA by Just Coaching"
                  className="w-40 md:w-full"
                />
              </a>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => scrollToSection("accueil")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Accueil
                </button>
                <button
                  onClick={() => navigateToPage("/notre-methode")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Notre méthode
                </button>
                <button
                  onClick={() => navigateToPage("/equipe")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Notre équipe
                </button>

                {/* Menu déroulant Prestations */}
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-foreground hover:text-primary transition-colors focus:outline-none">
                    Prestations
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-white border border-gray-200 shadow-lg">
                    <DropdownMenuItem
                      onClick={() => navigateToPage("/apa-lieu-travail")}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      APA sur le lieu de travail
                    </DropdownMenuItem>
                    <DropdownMenuItem
                      onClick={() => navigateToPage("/apa-seniors")}
                      className="cursor-pointer hover:bg-gray-50"
                    >
                      APA pour les séniors
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <button
                  onClick={() => navigateToPage("/resultats-temoignages")}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  Résultats & Témoignages
                </button>
                <button
                  onClick={openContactForm}
                  className="bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to text-white px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                >
                  Contact
                </button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-foreground hover:text-primary"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white shadow-lg">
              <button
                onClick={() => scrollToSection("accueil")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Accueil
              </button>
              <button
                onClick={() => navigateToPage("/notre-methode")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Notre méthode
              </button>
              <button
                onClick={() => navigateToPage("/equipe")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Notre équipe
              </button>

              {/* Menu mobile Prestations */}
              <div className="px-3 py-2">
                <div className="text-foreground font-medium mb-2">
                  Prestations
                </div>
                <div className="pl-4 space-y-1">
                  <button
                    onClick={() => navigateToPage("/apa-lieu-travail")}
                    className="block w-full text-left py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    APA sur le lieu de travail
                  </button>
                  <button
                    onClick={() => navigateToPage("/apa-seniors")}
                    className="block w-full text-left py-1 text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    APA pour les séniors
                  </button>
                </div>
              </div>

              <button
                onClick={() => navigateToPage("/resultats-temoignages")}
                className="block px-3 py-2 text-foreground hover:text-primary transition-colors w-full text-left"
              >
                Résultats & Témoignages
              </button>
              <button
                onClick={openContactForm}
                className="block px-3 py-2 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to text-white rounded-lg hover:opacity-90 transition-opacity w-full text-left"
              >
                Contact
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Contact Form Modal */}
      <ContactForm
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
      />
    </>
  );
};

export default Navigation;

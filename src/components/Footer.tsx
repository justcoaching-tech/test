import React, { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";
import useGTM from "@/hooks/use-gtm";

const Footer = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const { trackCTA } = useGTM();

  const openContactForm = () => {
    trackCTA("Nous contacter");

    setIsContactFormOpen(true);
  };

  return (
    <>
      <footer className="bg-background border-t border-border">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-12">
            {/* Logo et description */}
            <div className="flex flex-col w-full md:w-3/4">
              <h3 className="text-lg font-semibold text-foreground">EDUCAPA</h3>
              <p className="text-sm font-medium text-primary italic flex-grow mb-6">
                "Éduquer pour bouger, rendons le mouvement accessible"
              </p>
              <div className="flex flex-row flex-wrap gap-8 w-full">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:contact@educapa.fr"
                      className="text-sm text-muted-foreground flex flex-col"
                    >
                      contact@educapa.fr
                      <span className="text-xs text-muted-foreground">
                        Réponse sous 24h
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">
                      Téléphone
                    </h4>
                    <a
                      href="tel:0744980049"
                      className="text-sm text-muted-foreground flex flex-col"
                    >
                      07 44 98 00 49
                      <span className="text-xs text-muted-foreground">
                        Lun-Ven 9h-18h
                      </span>
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm mb-1">
                      National
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      France entière
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Déplacements possibles
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Button */}
            <div className="w-full md:w-1/4 flex-grow flex items-center justify-center md:justify-end">
              <Button
                onClick={openContactForm}
                className="bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to text-white px-6 py-3 rounded-lg hover:opacity-90 transition-opacity"
              >
                Nous contacter
              </Button>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Copyright */}
          <div className="flex flex-col md:flex-row gap-8 md:gap-0 items-center md:justify-between">
            <ul className="flex gap-5">
              <li className="text-sm text-muted-foreground hover:text-primary transition-colors">
                <a href="/mentions-legales">Mentions légales & cgu</a>
              </li>
              <li className="text-sm text-muted-foreground hover:text-primary transition-colors">
                <a href="/politique-de-confidentialite">Confidentialité</a>
              </li>
            </ul>
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} EDUCAPA. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Form Modal */}
      <ContactForm
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
      />
    </>
  );
};

export default Footer;

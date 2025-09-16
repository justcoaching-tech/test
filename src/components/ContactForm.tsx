import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactForm = ({ isOpen, onClose }: ContactFormProps) => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    type: "",
    message: "",
    consent: false,
  });

  const { toast } = useToast();

  const MAX_MESSAGE_LENGTH = 350;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.consent) {
      toast({
        title: "Action requise",
        description:
          "Veuillez accepter l'utilisation de vos informations pour être recontacté.",
        variant: "destructive",
      });
      return;
    }

    try {
      await fetch("https://api.justcoaching.fr/educapa/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      toast({
        title: "Message envoyé !",
        description: "Nous vous recontacterons dans les plus brefs délais.",
        variant: "success",
      });

      // Reset du formulaire et fermeture de la modale
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        type: "",
        message: "",
        consent: false,
      });
      onClose();
    } catch (error) {
      console.error("Erreur:", error);
      toast({
        title: "Erreur",
        description:
          "Une erreur s'est produite lors de l'envoi du message. Veuillez réessayer.",
        variant: "destructive",
      });
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const target = e.target as HTMLInputElement;
    const value = target.type === "checkbox" ? target.checked : target.value;
    const name = target.name;

    if (
      name === "message" &&
      typeof value === "string" &&
      value.length > MAX_MESSAGE_LENGTH
    ) {
      return;
    }

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground mb-4">
            Contactez-nous
          </DialogTitle>
        </DialogHeader>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Info */}
          <div className="space-y-6">
            <div>
              <p className="text-muted-foreground mb-6">
                Notre équipe est à votre disposition pour étudier vos besoins et
                vous proposer un accompagnement sur mesure en Activité Physique
                Adaptée.
              </p>
            </div>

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

          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Nom complet *
                  </label>
                  <Input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Email *
                  </label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Téléphone
                  </label>
                  <Input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="06 07 08 09 10"
                  />
                </div>
                <div>
                  <label
                    htmlFor="type"
                    className="block text-sm font-medium text-foreground mb-1"
                  >
                    Type de demande *
                  </label>
                  <select
                    id="type"
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-input rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-colors bg-background"
                  >
                    <option value="">Sélectionner</option>
                    <option value="particulier">Particulier</option>
                    <option value="entreprise">Entreprise</option>
                    <option value="collectivite">Collectivité</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-foreground"
                  >
                    Message *
                  </label>
                  <span
                    className={`text-xs ${
                      formData.message.length > MAX_MESSAGE_LENGTH
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formData.message.length}/{MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Décrivez votre projet et vos besoins..."
                  className={
                    formData.message.length > MAX_MESSAGE_LENGTH
                      ? "border-destructive"
                      : ""
                  }
                />
              </div>

              <div className="flex items-start space-x-2">
                <input
                  type="checkbox"
                  id="consent"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <label
                  htmlFor="consent"
                  className="text-sm text-muted-foreground"
                >
                  J'accepte que mes informations soient utilisées pour me
                  recontacter dans le cadre de ma demande. *
                </label>
              </div>

              <Button
                type="submit"
                className="w-full flex items-center justify-center gap-2"
              >
                Envoyer le message
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactForm;

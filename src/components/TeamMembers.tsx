import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import ContactForm from "./ContactForm";
import { useState } from "react";
import useGTM from "@/hooks/use-gtm";

const TeamMembers = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const { trackCTA } = useGTM();

  const openContactForm = () => {
    trackCTA("Rejoignez-nous");

    setIsContactFormOpen(true);
  };

  return (
    <section className="py-16 bg-background">
      <div className="max-w-6xl mx-auto px-4">
        {/* Titre Équipe pilote */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Équipe pilote
          </h2>
        </div>

        {/* Texte descriptif avec encadré coloré */}
        <div className="text-center mb-12">
          <div className="rounded-2xl p-8">
            <p className="text-lg text-foreground max-w-4xl mx-auto leading-relaxed">
              Nos professionnels possèdent toutes les connaissances et
              compétences pratiques et scientifiques pour la mise en mouvement
              au travers de l'APA, pour des personnes ayant des besoins
              spécifiques les empêchant de pratiquer dans des conditions
              ordinaires.
            </p>
          </div>
        </div>

        {/* cartes */}
        <div className="flex flex-wrap w-full mx-auto justify-center items-center gap-8 mb-8">
          {/* Carte Mathieu ANDRIANOELY */}
          <div className="perspective-1000 h-96">
            <div className="relative w-[350px] h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
              {/* Face avant */}
              <Card
                className="absolute inset-0 backface-hidden text-center flex flex-col justify-center items-center p-6"
                style={{ backgroundColor: "#e1f0fe" }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to p-1">
                    <Avatar className="w-full h-full">
                      <AvatarImage
                        src="/lovable-uploads/fb8cf6d7-dc91-4b2b-a058-bb858108a015.png"
                        alt="Mathieu ANDRIANOELY"
                        className="object-cover object-center scale-150"
                        loading="lazy"
                      />
                      <AvatarFallback className="text-2xl">MA</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Mathieu ANDRIANOELY
                </h3>
                <h4 className="text-lg font-medium text-primary ">
                  Enseignant en APA / Doctorant en APA
                </h4>
              </Card>

              {/* Face arrière */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 p-8 flex flex-col justify-center bg-gray-800">
                <CardContent className="p-0">
                  <p className="text-sm text-white leading-relaxed">
                    <span className="font-semibold text-white">
                      À propos de Mathieu :
                    </span>
                    <br />
                    Enseignant en APA et doctorant, je suis passionné par
                    l'accès à l'APA pour tous les publics spécifiques. Rejoindre
                    EDUCAPA s'inscrit dans la suite logique de mon engagement.
                    Convaincu de son rôle de traitement non médicamenteux, je
                    suis ravi de contribuer à cette mission.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Carte Thomas COLTIER */}
          <div className="perspective-1000 h-96">
            <div className="relative w-[350px] h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
              {/* Face avant */}
              <Card
                className="absolute inset-0 backface-hidden text-center flex flex-col justify-center items-center p-6"
                style={{ backgroundColor: "#e1f0fe" }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to p-1">
                    <Avatar className="w-full h-full">
                      <AvatarImage
                        src="/lovable-uploads/f7024e68-8681-4982-9b2b-daa9dc246158.png"
                        alt="Thomas COLTIER"
                        className="object-cover scale-110"
                        loading="lazy"
                      />
                      <AvatarFallback className="text-2xl">TC</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Thomas COLTIER
                </h3>
                <h4 className="text-lg font-medium text-primary ">
                  Coordinateur en APA / Enseignant en APA
                </h4>
              </Card>

              {/* Face arrière */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 p-8 flex flex-col justify-center bg-gray-800">
                <CardContent className="p-0">
                  <p className="text-sm text-white leading-relaxed">
                    <span className="font-semibold text-white">
                      À propos de Thomas :
                    </span>
                    <br />
                    Enseignant en APA, je m'investis depuis plusieurs années
                    dans des projets avec hôpitaux et collectivités. Rendre le
                    mouvement accessible à tous, de façon encadrée, est
                    essentiel. Je suis fier de contribuer au développement d'une
                    association qui défend une approche pluridisciplinaire de la
                    santé par le mouvement.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Carte Rabenivo ANDRIANOELY */}
          <div className="perspective-1000 h-96">
            <div className="relative w-[350px] h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
              {/* Face avant */}
              <Card
                className="absolute inset-0 backface-hidden text-center flex flex-col justify-center items-center p-6"
                style={{ backgroundColor: "#e1f0fe" }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to p-1">
                    <Avatar className="w-full h-full">
                      <AvatarImage
                        src="/lovable-uploads/d72f1003-e982-4298-8881-845ea895c3e6.png"
                        alt="Rabenivo ANDRIANOELY"
                        className="object-cover object-center scale-150"
                        loading="lazy"
                      />
                      <AvatarFallback className="text-2xl">RA</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Rabenivo ANDRIANOELY
                </h3>
                <h4 className="text-lg font-medium text-primary">
                  Masseur-kinésithérapeute
                </h4>
              </Card>

              {/* Face arrière */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 p-8 flex flex-col justify-center bg-gray-800">
                <CardContent className="p-0">
                  <p className="text-sm text-white leading-relaxed">
                    <span className="font-semibold text-white">
                      À propos de Rabenivo :
                    </span>
                    <br />
                    Masseur-kinésithérapeute, je suis convaincu du rôle clé de
                    l'APA dans la prévention, la rééducation et la qualité de
                    vie. Rejoindre EDUCAPA est pour moi une belle opportunité de
                    soutenir une approche globale de la santé et de créer des
                    ponts entre professionnels.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Carte Thibaut GARNIER */}
          <div className="perspective-1000 h-96">
            <div className="relative w-[350px] h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
              {/* Face avant */}
              <Card
                className="absolute inset-0 backface-hidden text-center flex flex-col justify-center items-center p-6"
                style={{ backgroundColor: "#e1f0fe" }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to p-1">
                    <Avatar className="w-full h-full">
                      <AvatarImage
                        src="/lovable-uploads/15756e34-21cc-4c7e-a889-5e3d0999581c.png"
                        alt="Thibaut GARNIER"
                        className="object-cover scale-110"
                        loading="lazy"
                      />
                      <AvatarFallback className="text-2xl">TG</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Thibaut GARNIER
                </h3>
                <h4 className="text-lg font-medium text-primary ">
                  Masseur-kinésithérapeute / Enseignant en APA
                </h4>
              </Card>

              {/* Face arrière */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 p-8 flex flex-col justify-center bg-gray-800">
                <CardContent className="p-0">
                  <p className="text-sm text-white leading-relaxed">
                    <span className="font-semibold text-white">
                      À propos de Thibaut :
                    </span>
                    <br />
                    Mon double parcours me donne une vision globale du
                    mouvement, préventive et thérapeutique. Au sein d'EDUCAPA,
                    je conçois des programmes d'APA adaptés, en lien avec les
                    besoins du terrain. Spécialiste des troubles
                    musculosquelettiques, je suis fier de contribuer à une santé
                    durable par l'activité physique.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Carte Emilien PRAUD */}
          <div className="perspective-1000 h-96">
            <div className="relative w-[350px] h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
              {/* Face avant */}
              <Card
                className="absolute inset-0 backface-hidden text-center flex flex-col justify-center items-center p-6"
                style={{ backgroundColor: "#e1f0fe" }}
              >
                <div className="flex justify-center mb-6">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to p-1">
                    <Avatar className="w-full h-full">
                      <AvatarImage
                        src="/lovable-uploads/cbe24942-ff4a-4654-88d5-4c535d739a3d.png"
                        alt="Emilien PRAUD"
                        className="object-cover scale-110"
                        loading="lazy"
                      />
                      <AvatarFallback className="text-2xl">EP</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Emilien PRAUD
                </h3>
                <h4 className="text-lg font-medium text-primary">
                  Coach sportif / Nutritionniste
                </h4>
              </Card>

              {/* Face arrière */}
              <Card className="absolute inset-0 backface-hidden rotate-y-180 p-8 flex flex-col justify-center bg-gray-800">
                <CardContent className="p-0">
                  <p className="text-sm text-white leading-relaxed">
                    <span className="font-semibold text-white">
                      À propos d'Emilien :
                    </span>
                    <br />
                    Coach sportif spécialisé en nutrition, j'accompagne depuis
                    plusieurs années des publics variés autour de la santé et de
                    la performance. Rejoindre EDUCAPA prolonge mon engagement en
                    prévention, en intégrant une approche collective et
                    pluridisciplinaire de la santé.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Message de recrutement pour enseignants en APA */}
        <div className="text-center bg-primary/5 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Vous êtes enseignant en APA ?
          </h3>
          <p className="text-lg text-muted-foreground mb-6">
            Rejoignez-nous ! <br />
            Nous recherchons des enseignants en APA de terrain pour compléter
            notre équipe et développer nos actions sur le territoire.
          </p>

          <div className="flex flex-wrap justify-center gap-10 md:gap-6 py-10">
            <div className="flex flex-col gap-2 w-72 uppercase font-semibold text-md">
              <img
                src="/images/icons/calendar-icon.webp"
                className="mx-auto mb-2"
                width={50}
                height={50}
                alt="icon dollar"
              />
              <h4>Augmentez votre chiffre d'affaires</h4>
            </div>
            <div className="flex flex-col gap-2 w-72 uppercase font-semibold text-md">
              <img
                src="/images/icons/euro-icon.webp"
                className="mx-auto mb-2"
                width={50}
                height={50}
                alt="icon fusee"
              />
              <h4>Développez votre activité</h4>
            </div>
            <div className="flex flex-col gap-2 w-72 uppercase font-semibold text-md">
              <img
                src="/images/icons/fusee-icon.webp"
                className="mx-auto mb-2"
                width={50}
                height={50}
                alt="icon euro"
              />
              <h4>Stabilisez vos revenus</h4>
            </div>
            <div className="flex flex-col gap-2 w-72 uppercase font-semibold text-md">
              <img
                src="/images/icons/money-icon.webp"
                className="mx-auto mb-2"
                width={50}
                height={50}
                alt="icon planning"
              />
              <h4>Gérer votre planning</h4>
            </div>
            <div className="flex flex-col gap-2 w-72 uppercase font-semibold text-md">
              <img
                src="/images/icons/target-icon.webp"
                className="mx-auto mb-2"
                width={50}
                height={50}
                alt="icon trophé"
              />
              <h4>montez en compétence</h4>
            </div>
            <div className="flex flex-col gap-2 w-72 uppercase font-semibold text-md">
              <img
                src="/images/icons/trophy-icon.webp"
                className="mx-auto mb-2"
                width={50}
                height={50}
                alt="icon cible"
              />
              <h4>Rejoignez une équipe motivée</h4>
            </div>
          </div>

          <Button
            size="lg"
            onClick={openContactForm}
            className="text-white mt-4"
          >
            Rejoignez-nous
          </Button>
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

export default TeamMembers;

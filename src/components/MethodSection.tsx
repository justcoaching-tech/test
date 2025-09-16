import { Target, ClipboardList, User, Settings } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import useGTM from "@/hooks/use-gtm";
import { useState } from "react";

const MethodSection = () => {
  const [lastOpenedAccordion, setLastOpenedAccordion] = useState<string | null>(
    null
  );

  const { trackAccordion } = useGTM();

  const handleAccordionChange = (value: string) => {
    const accordionNames: Record<string, string> = {
      analyse: "Analyse des besoins",
      humains: "Moyens humains",
      techniques: "Moyens techniques",
    };

    if (value === "") {
      trackAccordion(accordionNames[lastOpenedAccordion], "Close");

      setLastOpenedAccordion(null);
    } else {
      trackAccordion(accordionNames[value], "Open");

      setLastOpenedAccordion(value);
    }
  };

  return (
    <section className="py-20" style={{ backgroundColor: "#e1f0ff" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            La méthode EDUCAPA
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>

        <div className="space-y-12">
          <div className="bg-white/60 rounded-2xl p-8 md:p-12 backdrop-blur-sm border border-primary/10">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  Notre approche holistique de l'APA permet l'élaboration d'un
                  <span className="text-primary font-semibold">
                    {" "}
                    programme personnalisé
                  </span>{" "}
                  en fonction du bénéficiaire (besoins, capacités et envies).
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Il s'agit de mettre au cœur de notre accompagnement
                  l'amélioration de la qualité de vie de nos bénéficiaires.
                  <br />
                  Nous accordons également une attention particulière
                  <br />à
                  <span className="text-primary font-medium">
                    {" "}
                    l'éducation des publics
                  </span>{" "}
                  que nous rencontrons,
                  <br />
                  afin de donner envie à nos bénéficiaires de prendre en <br />
                  main leur propre santé et d'adopter un mode de vie plus actif.
                </p>
              </div>
              <div className="flex justify-center lg:justify-end">
                <img
                  src="/lovable-uploads/488d79f9-917c-4bf0-8bd4-065c69885f1e.png"
                  alt="Séance d'APA en groupe"
                  className="rounded-xl shadow-lg max-w-full h-auto"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-gradient-from to-gradient-to rounded-2xl p-8 mb-8 border border-primary/20">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    Notre objectif
                  </h3>
                  <p className="text-white leading-relaxed">
                    Proposer une{" "}
                    <span className="text-white font-medium">
                      prise en charge pertinente et complète
                    </span>
                    , qui s'adapte au public que nous rencontrons.
                  </p>
                </div>
              </div>
            </div>

            <Accordion
              type="single"
              collapsible
              className="space-y-4"
              onValueChange={handleAccordionChange}
            >
              <AccordionItem
                value="analyse"
                className="bg-white rounded-lg border border-primary/20 overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-4 hover:bg-primary/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-sky-200 rounded-full flex items-center justify-center">
                      <ClipboardList className="w-5 h-5 text-sky-500" />
                    </div>
                    <span className="text-lg font-semibold text-left">
                      Analyse des besoins
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="pt-4 border-t border-primary/10">
                    <p className="text-muted-foreground leading-relaxed">
                      Compréhension des besoins (caractéristiques du public,
                      contraintes organisationnelles, particularités du
                      contexte…).
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="humains"
                className="bg-white rounded-lg border border-primary/20 overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-4 hover:bg-primary/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-lg font-semibold text-left">
                      Moyens humains
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="pt-4 border-t border-primary/10 space-y-4">
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">
                        Enseignant en APA qualifié
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Intervention d'un enseignant en APA qualifié et
                        spécialisé, qui réalisera les séances d'APA en
                        adéquation avec les objectifs définis.
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">
                        Coordinateur APA
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        Supervision d'un coordinateur APA pour organiser et
                        suivre le programme. Il s'assure de la qualité des
                        interventions et constitue l'interlocuteur privilégié
                        pour toutes questions concernant le suivi et la
                        pertinence du programme.
                      </p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem
                value="techniques"
                className="bg-white rounded-lg border border-primary/20 overflow-hidden"
              >
                <AccordionTrigger className="px-6 py-4 hover:bg-primary/5 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
                      <Settings className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="text-lg font-semibold text-left">
                      Moyens techniques
                    </span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="pt-4 border-t border-primary/10">
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Réalisation de tests avant puis après le programme d'APA.
                      Il est important pour nous de proposer des séances
                      pertinentes, qui s'inscrivent réellement dans
                      l'amélioration de la santé globale des publics que nous
                      encadrons, et dans l'atteinte des objectifs définis.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      C'est pourquoi chacune de nos prises en charge débute et
                      se termine par plusieurs tests qui permettent de rendre
                      compte de manière objective des
                      <span className="text-purple-600 font-medium">
                        {" "}
                        impacts du programme
                      </span>{" "}
                      sur les bénéficiaires.
                    </p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MethodSection;

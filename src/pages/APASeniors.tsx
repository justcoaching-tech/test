import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Target, ClipboardList, User, Users } from "lucide-react";
import { useState } from "react";
import usePageSEO from "@/hooks/use-page-seo";
import useGTM from "@/hooks/use-gtm";

const stepsData = [
  {
    title: "Évaluation",
    description:
      "Avant le programme, nous évaluerons la condition physique et l’aspect psycho-social du sénior afin de personnaliser au mieux le programme. Par la suite, ces évaluations seront de nouveau réalisées en fin de programme pour observer les bénéfices de la pratique du programme en APA.",
  },
  {
    title: " Moyens techniques et humains",
    description:
      "Notre enseignant en APA, qualifié et spécialiste animera les séances. De plus, un coordinateur APA supervisera l’ensemble du programme afin de garantir un suivi de qualité.",
  },
  {
    title: " Programme d’APA personnalisé",
    description:
      "Nos séances d’APA, individuelles ou collectives, sont adaptées aux besoins et capacités des séniors. Les exercices peuvent inclure des activités physiques favorisant l’autonomie comme le parcours moteur, pour des séniors dépendants ou encore des activités favorisant le bien-être comme le pilates, pour des séniors plus autonomes.",
  },
  {
    title: "Suivi",
    description:
      "Nous garantissons un suivi de qualité grâce à des professionnels qualifiés et spécialistes. Leurs compétences permettront d’adapter au mieux les exercices afin de maximiser les bénéfices que ce soit au niveau physique, psychologique et social.",
  },
];

const APASeniors = () => {
  usePageSEO({
    title: "EDUCAPA - APA seniors",
    description:
      "Face aux enjeux du vieillissement, l'activité physique adaptée représente une solution concrète pour préserver l'autonomie et la qualité de vie.",
    keywords: [
      "activité physique adaptée seniors",
      "prévention perte d’autonomie",
      "bien-être et santé des aînés",
      "lutte contre l’isolement senior",
    ],
  });

  const [isContactFormOpen, setIsContactFormOpen] = useState(false);
  const [lastOpenedAccordion, setLastOpenedAccordion] = useState<string | null>(
    null
  );

  const { trackAccordion } = useGTM();

  const handleAccordionChange = (value: string) => {
    const accordionNames: Record<string, string> = {
      physique: "Seniors autonomes ou semi-autonomes",
      psychologique: "Seniors dépendants",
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
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Section Les défis des seniors */}
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Les défis des seniors
            </h1>
            <h2 className="text-xl text-muted-foreground max-w-4xl mx-auto mb-8">
              Face aux enjeux du vieillissement, l'activité physique adaptée
              représente une solution concrète pour préserver l'autonomie et la
              qualité de vie.
            </h2>

            {/* Encadré avec dégradé */}
            <div className="bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to text-white p-4 rounded-xl shadow-lg max-w-lg mx-auto mb-12">
              <p className="text-lg font-semibold">
                L'APA : une réponse adaptée à tous ces défis
              </p>
            </div>
          </div>

          {/* Trois cartes problèmes */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Carte 1 - Risque de chute avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="absolute inset-0 border-2 border-red-200 bg-gradient-to-br from-red-50 to-red-100 shadow-lg backface-hidden">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <img
                          src="/lovable-uploads/6d5eaa3f-fe83-4bb5-a592-70a47bfcb6ac.png"
                          alt="Risque de chute"
                          className="w-12 h-12 filter brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-red-800 mb-3">
                        Risque de chute
                      </h3>
                      <p className="text-red-700 text-sm">
                        Survolez pour voir les détails
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="absolute inset-0 border-2 border-red-200 bg-gradient-to-br from-red-100 to-red-200 shadow-lg backface-hidden rotate-y-180">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-red-800 mb-4">
                        Chiffres clés
                      </h4>
                      <div className="text-red-700 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-start gap-2">
                          <span className="text-red-800 font-bold">•</span>
                          <span>
                            33% des plus de 65 ans chutent chaque&nbsp;année
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-red-800 font-bold">•</span>
                          <span>
                            50% des plus de 80 ans sont&nbsp;concernés
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-red-800 font-bold">•</span>
                          <span>
                            450 000 ont recours aux urgences par&nbsp;an
                          </span>
                        </div>
                        <div className="font-semibold mt-3 text-red-900 text-sm">
                          L'activité physique réduit le risque de
                          30%&nbsp;à&nbsp;50%
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Carte 2 - Isolement social avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="absolute inset-0 border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100 shadow-lg backface-hidden">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-orange-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <Users className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-orange-800 mb-3">
                        Isolement social
                      </h3>
                      <p className="text-orange-700 text-sm">
                        Survolez pour voir les détails
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="absolute inset-0 border-2 border-orange-200 bg-gradient-to-br from-orange-100 to-orange-200 shadow-lg backface-hidden rotate-y-180">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-orange-800 mb-4">
                        Chiffres clés
                      </h4>
                      <div className="text-orange-700 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-start gap-2">
                          <span className="text-orange-800 font-bold">•</span>
                          <span>
                            530 000 seniors en situation de mort&nbsp;sociale
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-orange-800 font-bold">•</span>
                          <span>
                            2 millions isolés des cercles familiaux
                            et&nbsp;amicaux
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-orange-800 font-bold">•</span>
                          <span>
                            Le nombre d'isolés a doublé depuis&nbsp;2017
                          </span>
                        </div>
                        <div className="font-semibold mt-3 text-orange-900 text-sm">
                          Impact majeur sur la santé physique et&nbsp;mentale
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Carte 3 - Perte d'autonomie avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="absolute inset-0 border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100 shadow-lg backface-hidden">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-yellow-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                        <img
                          src="/lovable-uploads/25dabf9c-ec8f-421b-aa13-1e1903b3193d.png"
                          alt="Perte d'autonomie"
                          className="w-12 h-12 filter brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-yellow-800 mb-3">
                        Perte d'autonomie
                      </h3>
                      <p className="text-yellow-700 text-sm">
                        Survolez pour voir les détails
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="absolute inset-0 border-2 border-yellow-200 bg-gradient-to-br from-yellow-100 to-yellow-200 shadow-lg backface-hidden rotate-y-180">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h4 className="text-lg font-bold text-yellow-800 mb-4">
                        Chiffres clés
                      </h4>
                      <div className="text-yellow-700 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-start gap-2">
                          <span className="text-yellow-800 font-bold">•</span>
                          <span>2,5 millions de seniors&nbsp;concernés</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-yellow-800 font-bold">•</span>
                          <span>4 millions prévu d'ici&nbsp;2050</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-yellow-800 font-bold">•</span>
                          <span>
                            75% des plus de 85 ans ont des&nbsp;limitations
                          </span>
                        </div>
                        <div className="font-semibold mt-3 text-yellow-900 text-sm">
                          C'est un enjeu majeur de&nbsp;société
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nouvelle section avec fond bleu clair */}
      <section className="py-16" style={{ backgroundColor: "#e1f0fe" }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Pourquoi l'APA pour les seniors ?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              L'activité physique adaptée offre de nombreux bienfaits pour les
              seniors, tant sur le plan physique que psychologique et social
            </p>
          </div>

          {/* Quatre cartes */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Carte 1 - Santé physique avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="absolute inset-0 bg-white shadow-lg backface-hidden">
                  <CardContent className="p-6 h-full flex flex-col items-center justify-center">
                    <div className="text-center flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full mb-4 flex items-center justify-center">
                        <img
                          src="/lovable-uploads/3e9867e4-4fd2-4d93-9132-8df30ce475d3.png"
                          alt="Santé physique"
                          className="w-12 h-12 filter brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        Santé physique
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Améliore la capacité cardiorespiratoire, la force
                        musculaire et l'équilibre
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="absolute inset-0 bg-white shadow-lg backface-hidden rotate-y-180">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Bienfaits
                      </h3>
                      <div className="text-gray-600 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Prévention de la sarcopénie
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Réduction des douleurs articulaires
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Diminution du risque de chutes
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Augmentation de l'autonomie
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Carte 2 - Bien-être mental avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="bg-white shadow-lg backface-hidden absolute inset-0">
                  <CardContent className="p-6 h-full flex flex-col items-center justify-center">
                    <div className="text-center flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full mb-4 flex items-center justify-center">
                        <img
                          src="/lovable-uploads/05c62dd3-070a-4e55-8761-6f3a4a43273a.png"
                          alt="Bien-être mental"
                          className="w-12 h-12 filter brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        Bien-être mental
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Impact positif prouvé sur l'anxiété, la dépression et le
                        stress
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="bg-white shadow-lg backface-hidden rotate-y-180 absolute inset-0">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Bienfaits
                      </h3>
                      <div className="text-gray-600 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Réduction du stress et de l'anxiété
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Amélioration de l'humeur
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Sentiment de bien-être général
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Meilleure qualité de sommeil
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Carte 3 - Lien social avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="bg-white shadow-lg backface-hidden absolute inset-0">
                  <CardContent className="p-6 h-full flex flex-col items-center justify-center">
                    <div className="text-center flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full mb-4 flex items-center justify-center">
                        <img
                          src="/lovable-uploads/6da73917-55a5-4f6d-afdc-2ffe8c3b8775.png"
                          alt="Lien social"
                          className="w-12 h-12 filter brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        Lien social
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Lutte contre l'isolement grâce aux séances de groupe et
                        aux interactions
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="bg-white shadow-lg backface-hidden rotate-y-180 absolute inset-0">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Bienfaits
                      </h3>
                      <div className="text-gray-600 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Échanges et interactions sociales
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Objectifs communs motivants
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Moments conviviaux réguliers
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Maintien du lien communautaire
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Carte 4 - Autonomie quotidienne avec effet flip */}
            <div className="perspective-1000 h-64">
              <div className="relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180 group">
                {/* Face avant */}
                <Card className="bg-white shadow-lg backface-hidden absolute inset-0">
                  <CardContent className="p-6 h-full flex flex-col items-center justify-center">
                    <div className="text-center flex flex-col items-center">
                      <div className="w-16 h-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full mb-4 flex items-center justify-center">
                        <img
                          src="/lovable-uploads/426bc974-67fa-4d3a-bb8e-8e43f59da6af.png"
                          alt="Autonomie quotidienne"
                          className="w-12 h-12 filter brightness-0 invert"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-gray-800 mb-2">
                        Autonomie quotidienne
                      </h3>
                      <p className="text-gray-600 text-xs leading-relaxed">
                        Préservation des capacités motrices pour les gestes du
                        quotidien
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {/* Face arrière */}
                <Card className="bg-white shadow-lg backface-hidden rotate-y-180 absolute inset-0">
                  <CardContent className="p-6 h-full flex flex-col justify-center">
                    <div className="text-center">
                      <h3 className="text-lg font-bold text-gray-800 mb-4">
                        Bienfaits
                      </h3>
                      <div className="text-gray-600 text-xs space-y-2 leading-relaxed">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Maintien de l'indépendance
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Gestes quotidiens facilités
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">Mobilité préservée</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-800 font-bold">•</span>
                          <span className="text-left">
                            Confiance en soi renforcée
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Comment intervenir */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Comment intervenir ?
            </h2>
          </div>

          {/* Un seul bloc */}
          {/* <div className="grid lg:grid-cols-2 gap-12 items-start"> */}
          <div className="flex flex-col md:flex-row w-full">
            {/* Colonne de gauche - Bloc informatif et Accordion */}
            <div className="w-full md:w-1/2 space-y-6">
              {/* Bloc informatif aligné avec les accordéons */}
              <div className="bg-gradient-to-r from-purple-100 to-blue-100 border-l-4 border-purple-500 rounded-lg p-8 min-h-[120px] flex items-center">
                <p className="text-base text-gray-700 leading-relaxed">
                  L'intervention des enseignants APA varie selon le degré
                  d'autonomie des seniors et le contexte d'intervention. Les
                  objectifs et méthodes sont adaptés aux besoins spécifiques
                </p>
              </div>

              {/* Accordion avec deux blocs seulement */}
              <Accordion
                type="single"
                collapsible
                className="space-y-5"
                onValueChange={handleAccordionChange}
              >
                <AccordionItem
                  value="physique"
                  className="bg-white rounded-lg border border-primary/20 overflow-hidden shadow-sm"
                >
                  <AccordionTrigger className="px-8 py-6 hover:bg-primary/5 transition-colors min-h-[80px]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-sky-200 rounded-full flex items-center justify-center">
                        <ClipboardList className="w-6 h-6 text-sky-500" />
                      </div>
                      <span className="text-xl font-semibold text-left">
                        Seniors autonomes ou semi-autonomes
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-8 pb-8">
                    <div className="pt-6 border-t border-primary/10">
                      <p className="text-muted-foreground leading-relaxed italic mb-3 text-base">
                        Club seniors, maisons du bel âge, CCAS
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-3 text-base">
                        Intervention basée sur un triple enjeu pour favoriser le
                        bien-être global
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-4 text-base">
                        Nos enjeux de l'intervention :
                      </p>
                      <div className="text-muted-foreground text-base space-y-3 ml-4">
                        <div className="flex items-start gap-3">
                          <span className="text-gray-800 font-bold">•</span>
                          <span>
                            <strong>Physique :</strong> Amélioration de la
                            condition physique générale
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-gray-800 font-bold">•</span>
                          <span>
                            <strong>Psychologique :</strong> Réduction de
                            l'anxiété et de la dépression
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-gray-800 font-bold">•</span>
                          <span>
                            <strong>Social :</strong> Favorisation des
                            interactions pour rompre l'isolement
                          </span>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem
                  value="psychologique"
                  className="bg-white rounded-lg border border-primary/20 overflow-hidden shadow-sm"
                >
                  <AccordionTrigger className="px-8 py-6 hover:bg-primary/5 transition-colors min-h-[80px]">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-blue-600" />
                      </div>
                      <span className="text-xl font-semibold text-left">
                        Seniors dépendants
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-8 pb-8">
                    <div className="pt-6 border-t border-primary/10">
                      <p className="text-muted-foreground leading-relaxed italic mb-3 text-base">
                        EHPADS et établissements spécialisés
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-3 text-base">
                        Accompagnement adapté aux maladies chroniques et
                        limitations de mobilité
                      </p>
                      <p className="text-muted-foreground leading-relaxed mb-4 text-base">
                        Nos enjeux de l'intervention :
                      </p>
                      <div className="text-muted-foreground text-base space-y-3 ml-4">
                        <div className="flex items-start gap-3">
                          <span className="text-gray-800 font-bold">•</span>
                          <span>
                            <strong>Physique :</strong> Réduction des risques de
                            chute, maintien de la condition physique
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-gray-800 font-bold">•</span>
                          <span>
                            <strong>Psychologique :</strong> Amélioration de la
                            confiance et de l'estime de soi
                          </span>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-gray-800 font-bold">•</span>
                          <span>
                            <strong>Social :</strong> Création et maintien de
                            liens sociaux
                          </span>
                        </div>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            {/* Colonne de droite - Image */}
            <div className="w-full md:w-1/2 pl-0 pt-6 md:pl-6 md:pt-0">
              <div
                className="rounded-xl overflow-hidden"
                style={{ width: "w-full", height: "230px" }}
              >
                <img
                  src="/lovable-uploads/cb21038c-1e1c-4578-805b-964193f7c29f.png"
                  alt="Groupe de seniors pratiquant l'activité physique en extérieur"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              {/* Encadré Notre objectif déplacé sous l'image */}
              <div
                className="bg-gradient-to-r from-gradient-from to-gradient-to rounded-2xl p-4 border border-primary/20 mt-8"
                style={{ width: "w-full", height: "120px" }}
              >
                <div className="flex items-start gap-3 h-full">
                  <div className="w-10 h-10 bg-white/30 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex flex-col justify-center h-full">
                    <h3 className="text-lg font-bold text-white mb-2">
                      Notre objectif
                    </h3>
                    <p className="text-white leading-relaxed text-sm">
                      Proposer une{" "}
                      <span className="text-white font-medium">
                        prise en charge pertinente et complète
                      </span>
                      , qui s'adapte au public que nous rencontrons
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section notre processus d’intervention */}
      <section className="py-16" style={{ backgroundColor: "#e1f0fe" }}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Notre processus d'intervention
            </h2>
            <h3 className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Découvrez les 7 étapes clés de notre accompagnement personnalisé
              pour l'APA en entreprise
            </h3>
          </div>

          {/* Steps */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {stepsData.map((step, index) => (
                <div
                  key={index}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
                >
                  {/* Step */}
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-purple-200 text-purple-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    {index + 1}
                  </div>
                  {/* Card */}
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                    <h4 className="font-bold text-slate-900 mb-1">
                      {step.title}
                    </h4>
                    <div className="text-slate-500">{step.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Contact Form Modal */}
      <ContactForm
        isOpen={isContactFormOpen}
        onClose={() => setIsContactFormOpen(false)}
      />
    </div>
  );
};

export default APASeniors;

import { Heart, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const APACards = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-20 max-w-5xl mx-auto">
          <div className="group perspective-1000">
            <div className="relative w-full h-80 transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
              <div className="absolute inset-0 w-full h-full backface-hidden">
                <Card
                  className="h-96 md:h-full border-2 border-purple-200 hover:shadow-xl transition-shadow duration-300"
                  style={{ backgroundColor: "#b898f4" }}
                >
                  <CardContent className="h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
                      <Heart className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      Qu'est-ce que l'APA ?
                    </h2>
                    <p className="text-white/90 mb-6">
                      Découvrez la définition de l'Activité Physique Adaptée
                    </p>
                    <div className="text-sm text-white font-medium">
                      Survolez pour en savoir plus →
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                <Card
                  className="h-96 md:h-full border-2 border-purple-200"
                  style={{ backgroundColor: "#b898f4" }}
                >
                  <CardContent className="h-full p-6 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-white mb-4 text-center">
                      Définition
                    </h3>
                    <p className="text-sm text-white/90 leading-relaxed">
                      « Domaine scientifique et professionnel de l'activité
                      physique s'adressant à toute personne n'ayant pas ou ne
                      pouvant pas pratiquer une activité physique ou sportive
                      dans des conditions ordinaires et qui présente des besoins
                      spécifiques de santé, de participation sociale ou
                      d'inclusion du fait d'une maladie, d'une limitation
                      fonctionnelle, d'une déficience, d'une vulnérabilité,
                      d'une situation de handicap, d'exclusion, d'une inactivité
                      ou d'une sédentarité »
                    </p>
                    <p className="text-xs text-white font-medium mt-4 text-center">
                      - Consortium National Activité Physique Adaptée - Santé
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          <div className="group perspective-1000">
            <div className="relative w-full h-80 transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
              <div className="absolute inset-0 w-full h-full backface-hidden">
                <Card
                  className="h-96 md:h-full border-2 hover:shadow-xl transition-shadow duration-300"
                  style={{ backgroundColor: "#59cefe", borderColor: "#59cefe" }}
                >
                  <CardContent className="h-full flex flex-col items-center justify-center p-8 text-center">
                    <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
                      <Target className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-4">
                      Pourquoi l'APA ?
                    </h2>
                    <p className="text-white/90 mb-6">
                      Comprenez l'importance et les enjeux de l'Activité
                      Physique Adaptée
                    </p>
                    <div className="text-sm text-white font-medium">
                      Survolez pour en savoir plus →
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180">
                <Card
                  className="h-96 md:h-full border-2"
                  style={{ backgroundColor: "#59cefe", borderColor: "#59cefe" }}
                >
                  <CardContent className="h-full p-6 flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-white mb-4 text-center">
                      Les enjeux
                    </h3>
                    <div className="space-y-4 text-sm text-white/90">
                      <p>
                        Depuis plusieurs années, l'activité physique se révèle
                        comme un{" "}
                        <span className="text-white font-medium">
                          enjeu de santé majeur
                        </span>{" "}
                        dans notre société.
                      </p>
                      <p>
                        Les bienfaits sur la santé globale (physique, mentale,
                        sociale) ne sont plus à prouver.
                      </p>
                      <p>
                        L'APA est dispensée par un{" "}
                        <span className="text-white font-medium">
                          professionnel formé
                        </span>{" "}
                        pour répondre aux contraintes et objectifs spécifiques.
                      </p>
                      <p className="text-white font-semibold text-center">
                        Peu importe le public (sénior, maladie chronique,
                        handicap, sédentaire), il existe un moyen d'adapter
                        l'activité physique.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default APACards;

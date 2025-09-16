import { Heart, CheckCircle, Users, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const EngagementSection = () => {
  const engagementPoints = [
    "Favoriser la prévention",
    "Améliorer la qualité de vie",
    "Encourager une approche inclusive",
  ];

  const structures = [
    "Structures médico-sociales",
    "Entreprises privées",
    "Collectivités publiques",
    "Autres structures",
  ];

  return (
    <section
      className="py-20"
      style={{ backgroundColor: "rgba(50, 150, 255, 0.15)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Notre engagement pour l'APA
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>

        <div className="space-y-12">
          <div className="bg-white rounded-2xl p-8 md:p-12">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                Nous croyons fermement que{" "}
                <span className="font-semibold">
                  l'activité physique est un moteur de bien-être et de santé
                </span>
                , accessible à tous, quels que soient l'âge, les capacités ou
                l'environnement professionnel. C'est dans cet esprit que notre
                association accompagne les structures dans la mise en place de
                programmes d'APA.
              </p>

              <div className="bg-gradient-to-r from-gradient-from to-gradient-to rounded-xl p-6 border border-gray-200">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <h3 className="text-xl font-bold text-white">
                    Notre mission
                  </h3>
                </div>
                <div className="flex flex-wrap sm:justify-center md:grid md:grid-cols-3 gap-4">
                  {engagementPoints.map((point, index) => (
                    <div
                      key={index}
                      className="flex md:flex-col items-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5 text-white flex-shrink-0" />
                      <span className="text-white font-medium">{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
              Qui accompagnons-nous ?
            </h3>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Notre expertise s'étend à tous types de structures souhaitant
              intégrer une{" "}
              <span className="text-primary font-medium">
                approche bienveillante et professionnelle
              </span>{" "}
              de l'activité physique adaptée.
            </p>

            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/2">
                <div className="grid md:grid-cols-2 gap-4">
                  <Card
                    className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                    style={{ width: "100%", height: "128px" }}
                  >
                    <CardContent className="p-4 text-center h-full flex flex-col justify-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground">
                        Structures médico-sociales
                      </h4>
                      <span className="text-xs text-muted-foreground">
                        (EHPADS, hôpitaux...)
                      </span>
                    </CardContent>
                  </Card>

                  <Card
                    className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                    style={{ width: "100%", height: "128px" }}
                  >
                    <CardContent className="p-4 text-center h-full flex flex-col justify-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground">
                        Entreprises privées
                      </h4>
                    </CardContent>
                  </Card>

                  <Card
                    className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                    style={{ width: "100%", height: "128px" }}
                  >
                    <CardContent className="p-4 text-center h-full flex flex-col justify-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground">
                        Collectivités publiques
                      </h4>
                      <span className="text-xs text-muted-foreground">
                        (CCAS)
                      </span>
                    </CardContent>
                  </Card>

                  <Card
                    className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                    style={{ width: "100%", height: "128px" }}
                  >
                    <CardContent className="p-4 text-center h-full flex flex-col justify-center">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2 group-hover:bg-primary/20 transition-colors">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <h4 className="font-semibold text-foreground">
                        Autres structures
                      </h4>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="w-full md:w-1/2 pl-0 pt-4 md:pl-4 md:pt-0">
                <Card
                  className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                  style={{ width: "100%", height: "273px" }}
                >
                  <CardContent className="p-0 h-full">
                    <img
                      src="/lovable-uploads/a4c44eb9-f484-45ce-a555-eaa6da45fb2f.png"
                      alt="Seniors pratiquant des exercices d'APA en groupe"
                      className="rounded-lg w-full h-full object-cover"
                      loading="lazy"
                    />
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

export default EngagementSection;

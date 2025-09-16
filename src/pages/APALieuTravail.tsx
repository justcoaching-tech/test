import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import {
  Users,
  Clock,
  TrendingUp,
  Heart,
  Brain,
  Building2,
  User,
  HeadphonesIcon,
} from "lucide-react";
import usePageSEO from "@/hooks/use-page-seo";

const stepsData = [
  {
    title: "Analyse des besoins",
    description:
      "Évaluation complète de votre environnement de travail et des contraintes spécifiques de vos équipes.",
  },
  {
    title: "Diagnostic personnalisé",
    description:
      "Identification des risques TMS et des axes d'amélioration prioritaires pour votre entreprise.",
  },
  {
    title: "Définition des objectifs",
    description:
      "Établissement d'objectifs SMART adaptés à votre contexte et à vos contraintes organisationnelles.",
  },
  {
    title: "Création du programme",
    description:
      "Conception d'un programme d'APA sur mesure intégrant exercices, formations et outils pratiques.",
  },
  {
    title: "Déploiement",
    description:
      "Accompagnement dans la mise en place progressive du programme avec formation des équipes.",
  },
  {
    title: "Suivi et ajustements",
    description:
      "Monitoring régulier des résultats et adaptation du programme selon les évolutions observées.",
  },
  {
    title: "Évaluation finale",
    description:
      "Bilan complet des résultats obtenus et recommandations pour la pérennisation des acquis.",
  },
];

const APALieuTravail = () => {
  usePageSEO({
    title: "EDUCAPA - APA sur le lieu de travail",
    description:
      "Face à l'augmentation de la sédentarité et à l'intensification des contraintes physiques du travail, l'Activité Physique Adaptée devient une réponse essentielle et économique pour préserver la santé des salariés et améliorer leur qualité de vie professionnelle.",
    keywords: [
      "activité physique adaptée en entreprise",
      "prévention troubles musculo-squelettiques",
      "bien-être au travail",
      "santé des salariés",
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Section principale */}
      <section className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4">
          {/* Titre principal */}
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Pourquoi l'APA sur le lieu de travail ?
          </h1>

          {/* Container principal avec deux colonnes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
            {/* Colonne gauche - Contenu */}
            <div className="space-y-12">
              {/* Section "Des chiffres qui parlent" avec fond personnalisé */}
              <div
                className="p-8 rounded-lg"
                style={{ backgroundColor: "#e1f0fe" }}
              >
                <h2 className="text-2xl font-bold mb-8">
                  Des chiffres qui parlent
                </h2>

                <div className="space-y-6">
                  {/* Statistique 1 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        4 personnes sur 5
                      </h3>
                      <p className="text-muted-foreground">
                        souffriront de mal de dos au cours de leur vie selon
                        l'OMS
                      </p>
                    </div>
                  </div>

                  {/* Statistique 2 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-lg flex items-center justify-center">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        150 à 300 minutes par semaine
                      </h3>
                      <p className="text-muted-foreground">
                        d'activité physique d'intensité modérée à vigoureuse
                        recommandées par l'OMS
                      </p>
                    </div>
                  </div>

                  {/* Statistique 3 */}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">
                        Au 21ème siècle
                      </h3>
                      <p className="text-muted-foreground">
                        l'activité physique représente un enjeu majeur de santé
                        publique
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Citation avec bordures arrondies */}
              <div className="border-l-4 border-primary pl-6 py-4 bg-primary/5 rounded-lg">
                <p className="text-base text-foreground leading-relaxed">
                  Face à l'augmentation de la sédentarité et à l'intensification
                  des contraintes physiques du travail, l'Activité Physique
                  Adaptée devient une réponse essentielle et économique pour
                  préserver la santé des salariés et améliorer leur qualité de
                  vie professionnelle.
                </p>
              </div>
            </div>

            {/* Colonne droite - Image */}
            <div className="flex items-stretch">
              <div className="w-full h-full min-h-[600px] rounded-lg overflow-hidden">
                <img
                  src="/lovable-uploads/45117ea5-ce12-410a-8f87-64cacdd2f758.png"
                  alt="Femme en tenue orange faisant des étirements au bureau"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section des bénéfices de l'APA - TRÈS RÉDUIT */}
      <section className="py-8" style={{ backgroundColor: "#e1f0fe" }}>
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">
            Les bénéfices de l'APA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Santé physique */}
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-base font-bold mb-2">Santé physique</h3>
              <p className="text-muted-foreground leading-relaxed text-xs">
                Prévention des troubles musculo-squelettiques (TMS),
                amélioration de la condition physique et réduction des douleurs
                chroniques
              </p>
            </div>

            {/* Bien-être mental */}
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full flex items-center justify-center">
                  <Brain className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-base font-bold mb-2">Bien-être mental</h3>
              <p className="text-muted-foreground leading-relaxed text-xs">
                Augmentation de la confiance en soi, de l'estime de soi et
                amélioration de la santé mentale
              </p>
            </div>

            {/* Cohésion d'équipe */}
            <div className="text-center">
              <div className="flex justify-center mb-3">
                <div className="w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-base font-bold mb-2">Cohésion d'équipe</h3>
              <p className="text-muted-foreground leading-relaxed text-xs">
                Renforcement des liens sociaux et amélioration de la
                communication entre collègues
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Comment intervenir */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">Comment intervenir ?</h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Chaque entreprise représente un environnement unique avec ses
              contraintes spécifiques. Notre approche personnalisée s'adapte à
              votre contexte pour une prise en charge optimale des TMS.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Colonne gauche - Image */}
            <div className="relative h-full">
              <img
                src="/lovable-uploads/7edfe5da-c7e6-4829-af4a-4075efc3db55.png"
                alt="Une femme ressentant des douleurs dorsales au bureau"
                className="w-full h-full object-cover rounded-lg shadow-lg"
                loading="lazy"
              />
            </div>

            {/* Colonne droite - Contenu */}
            <div className="space-y-8">
              <h3 className="text-2xl font-bold">
                Chaque entreprise a ses spécificités
              </h3>

              <div className="space-y-6">
                {/* Contraintes organisationnelles */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">
                      Contraintes organisationnelles
                    </h4>
                    <p className="text-muted-foreground">
                      Temps de travail, secteur d'activité, fonctionnement
                      interne
                    </p>
                  </div>
                </div>

                {/* Contraintes physiques */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-lg flex items-center justify-center">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">
                      Contraintes physiques
                    </h4>
                    <p className="text-muted-foreground">
                      Pénibilité physique, temps prolongé assis, variabilités
                      d'horaires
                    </p>
                  </div>
                </div>

                {/* Contraintes psycho-sociales */}
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-lg flex items-center justify-center">
                    <HeadphonesIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-2">
                      Contraintes psycho-sociales
                    </h4>
                    <p className="text-muted-foreground">
                      Charge mentale, télétravail, travailleurs isolés
                    </p>
                  </div>
                </div>
              </div>

              {/* Encadré engagement */}
              <div className="border-l-4 border-purple-600 pl-6 py-4 bg-purple-50 rounded-lg">
                <p className="text-foreground leading-relaxed">
                  <span className="font-semibold">Notre engagement :</span>{" "}
                  Chaque prise en charge est entièrement personnalisée pour
                  répondre aux défis spécifiques de votre environnement de
                  travail.
                </p>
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
    </div>
  );
};

export default APALieuTravail;

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { Star, Heart, Quote, Briefcase } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import usePageSEO from "@/hooks/use-page-seo";

const ResultatsEtTemoignages = () => {
  usePageSEO({
    title: "EDUCAPA - Résultats & Témoignages",
    description:
      "Découvrez l'impact concret de nos programmes d'APA à travers les résultats obtenus et les témoignages de nos participants.",
    keywords: [
      "résultats activité physique adaptée",
      "bénéfices santé APA",
      "impact bien-être et performance",
    ],
  });

  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  // Composant d'icône muscle personnalisé - nouveau pictogramme
  const MuscleIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/1ff0dbb0-057f-42cd-b715-d473a7622b52.png"
      alt="Muscle icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône d'équilibre
  const EquilibreIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/32aa5a79-9fcf-4bcd-a8c1-8b3ec1b2e5ab.png"
      alt="Équilibre icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône d'endurance (chronomètre uploadé)
  const EnduranceIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/8ffb1338-c5a9-4d07-9295-eb799437f1f6.png"
      alt="Endurance icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône de confiance en soi
  const ConfianceIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/a9af512a-516f-40e1-829f-4010aa59b2ab.png"
      alt="Confiance en soi icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône de satisfaction
  const SatisfactionIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/25364b99-50c2-4db2-8d88-b9e0202e91e5.png"
      alt="Satisfaction icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône d'intégration des routines
  const IntegrationIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/5029dcb3-e7a7-4941-ad3c-08cfd54f9b52.png"
      alt="Intégration des routines icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône de bénéfices sur la santé (stéthoscope avec cœur)
  const BeneficesSanteIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/79e748f6-402c-4425-bbf1-d27d1299353d.png"
      alt="Bénéfices sur la santé icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  // Nouvelle icône de réduction des douleurs (cœur avec pansement)
  const ReductionDouleursIcon = ({ className }: { className?: string }) => (
    <img
      src="/lovable-uploads/0fe16c83-ab69-4c72-a1ec-8266003fddc4.png"
      alt="Réduction des douleurs icon"
      className={className}
      style={{
        width: "32px",
        height: "32px",
        objectFit: "contain",
      }}
    />
  );

  const resultatsSeniors = [
    {
      icon: MuscleIcon,
      titre: "Force musculaire",
      pourcentage: "82%",
      description:
        "82% ont amélioré leur force musculaire (membre supérieur et inférieur)",
    },
    {
      icon: EquilibreIcon,
      titre: "Équilibre",
      pourcentage: "88%",
      description: "88% ont amélioré leur équilibre",
    },
    {
      icon: EnduranceIcon,
      titre: "Endurance",
      pourcentage: "78%",
      description: "78% ont amélioré leur endurance",
    },
    {
      icon: ConfianceIcon,
      titre: "Confiance en soi",
      pourcentage: "93%",
      description: "93% rapportent avoir amélioré leur confiance en soi",
    },
  ];

  const resultatsSalaries = [
    {
      icon: SatisfactionIcon,
      titre: "Satisfaction",
      pourcentage: "100%",
      description: "100% sont satisfaits des interventions et des intervenants",
    },
    {
      icon: IntegrationIcon,
      titre: "Intégration des routines",
      pourcentage: "67%",
      description:
        "67% ont intégré les routines d'échauffement + prévention au quotidien",
    },
    {
      icon: BeneficesSanteIcon,
      titre: "Bénéfices sur la santé",
      pourcentage: "79%",
      description: "79% voient les bénéfices des interventions sur leur santé",
    },
    {
      icon: ReductionDouleursIcon,
      titre: "Réduction des douleurs",
      pourcentage: "72%",
      description:
        "72% ressentent moins de douleurs pendant leur temps de travail et vie quotidienne",
    },
  ];

  const temoignages = [
    {
      nom: "Marie, 68 ans",
      contexte: "Programme APA Seniors",
      temoignage:
        "Grâce aux séances d'APA, j'ai retrouvé confiance en moi. Mes douleurs de dos ont diminué et je me sens plus énergique au quotidien. L'ambiance de groupe est vraiment motivante !",
      note: 5,
      img: "marie.jpg",
    },
    {
      nom: "Jean-Pierre, 72 ans",
      contexte: "Programme APA Seniors",
      temoignage:
        "Les exercices adaptés m'ont permis de maintenir mon autonomie. Je marche mieux, j'ai moins peur de tomber et surtout, ces moments me font beaucoup de bien moralement.",
      note: 5,
      img: "Jean-pierre.jpg",
    },
    {
      nom: "Sophie, 32 ans, Comptable",
      contexte: "APA en entreprise",
      temoignage:
        "Les séances d'échauffement matinales ont considérablement réduit mes tensions cervicales. Je me sens moins fatiguée en fin de journée et plus productive au travail.",
      note: 5,
      img: "Sophie.jpeg",
    },
    {
      nom: "Marc, 46 ans, Chef d'équipe",
      contexte: "APA en entreprise",
      temoignage:
        "Depuis que nous avons intégré les pauses actives dans notre routine, l'ambiance d'équipe s'est améliorée et nos arrêts maladie ont diminué. Un vrai plus pour notre entreprise !",
      note: 5,
      img: "Marc.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold font-marker text-white mb-6">
              Résultats & Témoignages
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Découvrez l'impact concret de nos programmes d'APA à travers les
              résultats obtenus et les témoignages de nos participants.
            </p>
          </div>
        </div>
      </section>

      {/* Résultats en chiffres */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Laissons les chiffres parler d'eux même
            </h2>
          </div>

          {/* Nouveau texte avec fond dégradé */}
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <div className="bg-gradient-to-r from-purple-100 via-blue-50 to-cyan-50 rounded-2xl p-8 border border-purple-200/30">
              <p className="text-lg text-foreground leading-relaxed mb-4">
                En faisant confiance à EDUCAPA, vous choisissez un
                accompagnement qui a déjà fait ses preuves et vous garanti
                l'atteinte des objectifs !
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                En effet, la mise en place d'évaluations en début et fin de
                programme nous permet de cadrer cette prise en charge et de se
                rendre compte des bénéfices de notre accompagnement APA sur
                l'aspect physique, mental et social des bénéficiaires.
              </p>
            </div>
          </div>

          {/* Résultats Public Sénior */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Le public sénior
              </h3>
              <p className="text-lg text-muted-foreground">
                Plus de 300 séniors ont bénéficié des interventions d'EDUCAPA
              </p>
            </div>

            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/2">
                <div className="grid md:grid-cols-2 gap-4">
                  {resultatsSeniors.map((resultat, index) => {
                    const ResultatIcon = resultat.icon;
                    return (
                      <div key={index} className="perspective-1000 h-48">
                        <div className="group relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180">
                          {/* Face avant */}
                          <Card className="absolute inset-0 backface-hidden">
                            <CardContent className="p-8 h-full flex flex-col items-center justify-center text-center">
                              <div className="w-16 h-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full flex items-center justify-center mx-auto mb-4">
                                <ResultatIcon className="w-8 h-8 text-white" />
                              </div>
                              <div className="text-4xl font-bold text-primary mb-2">
                                {resultat.pourcentage}
                              </div>
                              <h4 className="text-lg font-semibold text-foreground">
                                {resultat.titre}
                              </h4>
                            </CardContent>
                          </Card>

                          {/* Face arrière */}
                          <Card className="absolute inset-0 backface-hidden rotate-y-180">
                            <CardContent className="p-8 h-full flex items-center justify-center text-center">
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {resultat.description}
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="w-full md:w-1/2 pl-0 pt-4 md:pl-4 md:pt-0">
                <Card
                  className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                  style={{ width: "100%", height: "100%" }}
                >
                  <CardContent className="p-0 h-full">
                    <img
                      src="/lovable-uploads/a4c44eb9-f484-45ce-a555-eaa6da45fb2f.png"
                      alt="Seniors pratiquant des exercices d'APA en groupe"
                      className="rounded-lg w-full h-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* Résultats Public Salarié */}
          <div>
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                Le public salarié en entreprise
              </h3>
              <p className="text-lg text-muted-foreground">
                Plus de 200 salariés ont bénéficié des interventions d'EDUCAPA
              </p>
            </div>

            <div className="flex flex-col md:flex-row">
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="grid md:grid-cols-2 gap-4">
                  {resultatsSalaries.map((resultat, index) => {
                    const ResultatIcon = resultat.icon;
                    return (
                      <div key={index} className="perspective-1000 h-48">
                        <div className="group relative w-full h-full transform-style-preserve-3d transition-transform duration-700 hover:rotate-y-180">
                          {/* Face avant */}
                          <Card className="absolute inset-0 backface-hidden">
                            <CardContent className="p-8 h-full flex flex-col items-center justify-center text-center">
                              <div className="w-16 h-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to rounded-full flex items-center justify-center mx-auto mb-4">
                                <ResultatIcon className="w-8 h-8 text-white" />
                              </div>
                              <div className="text-4xl font-bold text-primary mb-2">
                                {resultat.pourcentage}
                              </div>
                              <h4 className="text-lg font-semibold text-foreground">
                                {resultat.titre}
                              </h4>
                            </CardContent>
                          </Card>

                          {/* Face arrière */}
                          <Card className="absolute inset-0 backface-hidden rotate-y-180">
                            <CardContent className="p-8 h-full flex items-center justify-center text-center">
                              <p className="text-sm text-muted-foreground leading-relaxed">
                                {resultat.description}
                              </p>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="w-full md:w-1/2 pr-0 pt-4 md:pr-4 md:pt-0 order-2 md:order-1">
                <Card
                  className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20"
                  style={{ width: "100%", height: "100%" }}
                >
                  <CardContent className="p-0 h-full">
                    <img
                      src="/images/company/exercice-international-group-relaxation-fitness-concept.webp"
                      alt="Salariés pratiquant une séance de relaxation en groupe"
                      className="rounded-lg w-full h-full object-cover"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Témoignages */}
      <section className="py-20" style={{ backgroundColor: "#e1f0fe" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Témoignages de nos participants
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Leurs mots valent mieux que tous les discours
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {temoignages.map((temoignage, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row"
              >
                <CardContent className="p-8 flex-1  order-2 md:order-1">
                  <div className="flex items-center mb-4">
                    <Quote className="w-8 h-8 text-primary mr-3" />
                    <div className="flex">
                      {[...Array(temoignage.note)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-5 h-5 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{temoignage.temoignage}"
                  </p>

                  <div className="border-t pt-4">
                    <p className="font-semibold text-foreground">
                      {temoignage.nom}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {temoignage.contexte}
                    </p>
                  </div>
                </CardContent>
                <div className="flex-1 bg-blue-200 rounded-tr-lg rounded-tl-lg md:rounded-tl-none md:rounded-br-lg overflow-hidden order-1 md:order-2">
                  <img
                    src={`/images/customers/${temoignage.img}`}
                    alt="Témoignage client"
                    className="w-full h-[250px] md:h-full object-cover"
                  />
                </div>
              </Card>
            ))}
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

export default ResultatsEtTemoignages;

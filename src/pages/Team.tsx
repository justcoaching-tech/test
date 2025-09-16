import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import TeamHero from "@/components/TeamHero";
import TeamMembers from "@/components/TeamMembers";
import usePageSEO from "@/hooks/use-page-seo";

const Team = () => {
  usePageSEO({
    title: "EDUCAPA - Notre Équipe",
    description:
      "Découvrez l'équipe passionnée de professionnels qui vous accompagne dans votre parcours de bien-être et d'activité physique adaptée.",
    keywords: [
      "professionnels activité physique adaptée",
      "équipe pluridisciplinaire santé",
      "enseignants en APA",
      "experts bien-être et prévention",
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <TeamHero />
      <TeamMembers />
      <Footer />
    </div>
  );
};

export default Team;

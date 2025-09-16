import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import MethodSection from "@/components/MethodSection";
import usePageSEO from "@/hooks/use-page-seo";

const NotreMethode = () => {
  usePageSEO({
    title: "EDUCAPA - Notre méthode",
    description:
      "Découvrez l'approche EDUCAPA pour l'Activité Physique Adaptée",
    keywords: [
      "méthode activité physique adaptée",
      "programme personnalisé santé",
      "accompagnement APA",
      "qualité de vie active",
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <section className="pt-24 pb-16 bg-gradient-to-r from-gradient-from via-gradient-via to-gradient-to">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold font-marker text-white mb-6">
              Notre méthode
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              Découvrez l'approche EDUCAPA pour l'Activité Physique Adaptée
            </p>
          </div>
        </div>
      </section>
      <MethodSection />
      <Footer />
    </div>
  );
};

export default NotreMethode;

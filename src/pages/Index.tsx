import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import usePageSEO from "@/hooks/use-page-seo";

const Index = () => {
  usePageSEO({
    title: "EDUCAPA - Activité Physique Adaptée",
    description: "Éduquer pour bouger, rendons le mouvement accessible",
    keywords: [
      "activité physique adaptée",
      "santé et bien-être",
      "prévention santé",
      "inclusion par le sport",
    ],
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <Footer />
    </div>
  );
};

export default Index;

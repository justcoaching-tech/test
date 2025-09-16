import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Index from "./pages/Index";
import NotreMethode from "./pages/NotreMethode";
import Team from "./pages/Team";
import APALieuTravail from "./pages/APALieuTravail";
import APASeniors from "./pages/APASeniors";
import ResultatsEtTemoignages from "./pages/ResultatsEtTemoignages";
import NotFound from "./pages/NotFound";
import MentionsLegales from "./pages/MentionsLegales";
import PolitiqueDeConfidentialite from "./pages/PolitiqueDeConfidentialite";
import { useGTMPageView } from "./hooks/use-gtm";

const queryClient = new QueryClient();

const ContentGroupTracker = () => {
  const location = useLocation();
  useGTMPageView(() => {
    const path = location.pathname;
    if (path === "/") return "Accueil";
    if (path.startsWith("/notre-methode")) return "Notre méthode";
    if (path.startsWith("/equipe")) return "Notre équipe";
    if (path.startsWith("/apa-lieu-travail")) return "APA lieu de travail";
    if (path.startsWith("/apa-seniors")) return "APA seniors";
    if (path.startsWith("/resultats-temoignages"))
      return "Résultats & Témoignages";
    if (path.startsWith("/mentions-legales")) return "Mentions légales";
    if (path.startsWith("/politique-de-confidentialite"))
      return "Politique de confidentialité";
    return "Autres";
  });
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ContentGroupTracker />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/notre-methode" element={<NotreMethode />} />
          <Route path="/equipe" element={<Team />} />
          <Route path="/apa-lieu-travail" element={<APALieuTravail />} />
          <Route path="/apa-seniors" element={<APASeniors />} />
          <Route
            path="/resultats-temoignages"
            element={<ResultatsEtTemoignages />}
          />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route
            path="/politique-de-confidentialite"
            element={<PolitiqueDeConfidentialite />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

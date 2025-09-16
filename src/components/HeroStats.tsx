import { Heart, Users } from "lucide-react";

const HeroStats = () => {
  return (
    <section
      className="py-6 border-t border-gray-100"
      style={{ backgroundColor: "rgba(50, 150, 255, 0.15)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-center gap-8 md:gap-20">
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Users className="w-16 h-16 text-purple-500" strokeWidth={1.5} />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              +100
            </div>
            <div className="text-slate-900">Intervenants</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <Heart className="w-16 h-16 text-purple-500" strokeWidth={1.5} />
            </div>
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              +650
            </div>
            <div className="text-slate-900">Accompagnements par mois</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 flex items-center justify-center">
                <img
                  src="/lovable-uploads/01368eaf-e6a6-403b-ac07-11fd2b10ced9.png"
                  alt="Carte de France"
                  className="w-16 h-16 object-contain"
                />
              </div>
            </div>
            <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
              National
            </div>
            <div className="text-slate-900">Couverture</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroStats;

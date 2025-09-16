
import { MapPin, Phone, Mail } from 'lucide-react';

const Coverage = () => {
  const regions = [
    "Île-de-France", "Auvergne-Rhône-Alpes", "Nouvelle-Aquitaine",
    "Occitanie", "Hauts-de-France", "Grand Est", "Provence-Alpes-Côte d'Azur",
    "Pays de la Loire", "Bretagne", "Normandie", "Bourgogne-Franche-Comté",
    "Centre-Val de Loire", "Corse"
  ];

  return (
    <section id="couverture" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Couverture Nationale
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            EDUCAPA intervient sur l'ensemble du territoire français grâce à 
            son réseau d'experts en Activité Physique Adaptée.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Map illustration */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/10 to-blue-500/10 rounded-2xl p-8 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-24 h-24 text-primary mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Partout en France
                </h3>
                <p className="text-muted-foreground">
                  Notre réseau national nous permet d'intervenir dans toutes les régions
                </p>
              </div>
            </div>
            
            {/* Floating contact info */}
            <div className="absolute -top-4 -right-4 bg-white rounded-xl shadow-lg p-4 max-w-xs">
              <div className="flex items-center gap-3 mb-2">
                <Phone className="w-5 h-5 text-primary" />
                <span className="text-sm font-medium">Contact National</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Une équipe dédiée pour répondre à vos besoins
              </p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Nos zones d'intervention
            </h3>
            
            <div className="grid grid-cols-2 gap-3 mb-8">
              {regions.map((region, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span className="text-sm text-foreground">{region}</span>
                </div>
              ))}
            </div>

            <div className="space-y-6">
              <div className="border-l-4 border-primary pl-6">
                <h4 className="font-semibold text-foreground mb-2">Déplacements sur site</h4>
                <p className="text-muted-foreground">
                  Nos intervenants se déplacent directement chez vous pour des 
                  accompagnements personnalisés et adaptés à votre environnement.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-500 pl-6">
                <h4 className="font-semibold text-foreground mb-2">Accompagnement à distance</h4>
                <p className="text-muted-foreground">
                  Possibilité de suivi et de conseils à distance pour maintenir 
                  la continuité de votre programme d'activité physique.
                </p>
              </div>
              
              <div className="border-l-4 border-green-500 pl-6">
                <h4 className="font-semibold text-foreground mb-2">Partenaires locaux</h4>
                <p className="text-muted-foreground">
                  Un réseau de partenaires qualifiés dans chaque région pour 
                  garantir la qualité de nos interventions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Coverage;

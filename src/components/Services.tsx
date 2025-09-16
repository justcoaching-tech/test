import { User, Building, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import ContactForm from './ContactForm';

const Services = () => {
  const [isContactFormOpen, setIsContactFormOpen] = useState(false);

  const services = [
    {
      icon: User,
      title: "Particuliers",
      description: "Accompagnement personnalisé pour votre bien-être",
      features: [
        "Programmes sur mesure",
        "Suivi individuel",
        "Adaptation aux pathologies",
        "Coaching à domicile"
      ],
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: Building,
      title: "Entreprises",
      description: "Solutions pour la santé de vos collaborateurs",
      features: [
        "Programmes en entreprise",
        "Ateliers de prévention",
        "Gestion du stress",
        "Team building actif"
      ],
      color: "from-blue-500 to-cyan-600"
    },
    {
      icon: MapPin,
      title: "Collectivités",
      description: "Services adaptés aux besoins des territoires",
      features: [
        "Programmes communautaires",
        "Inclusion sociale",
        "Seniors actifs",
        "Jeunes en insertion"
      ],
      color: "from-purple-500 to-violet-600"
    }
  ];

  return (
    <>
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Nos Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Des solutions adaptées à chaque public pour promouvoir l'activité physique 
              et améliorer la qualité de vie de tous.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group">
                {/* Header with gradient */}
                <div className={`bg-gradient-to-r ${service.color} p-8 text-white`}>
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-white/90">{service.description}</p>
                </div>

                {/* Content */}
                <div className="p-8">
                  <ul className="space-y-3 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button 
                    onClick={() => setIsContactFormOpen(true)}
                    className="w-full bg-gray-100 text-foreground py-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    En savoir plus
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Call to action */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Besoin d'un accompagnement sur mesure ?
              </h3>
              <p className="text-muted-foreground mb-6">
                Contactez-nous pour discuter de vos besoins spécifiques et découvrir 
                comment nous pouvons vous accompagner.
              </p>
              <button 
                onClick={() => setIsContactFormOpen(true)}
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Demander un devis
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Modal */}
      <ContactForm 
        isOpen={isContactFormOpen} 
        onClose={() => setIsContactFormOpen(false)} 
      />
    </>
  );
};

export default Services;

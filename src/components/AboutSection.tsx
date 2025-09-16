import { ArrowRight, Shield, Activity, Heart, Target, Zap } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const AboutSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: Shield,
      title: "Personnes en situation de handicap",
      description: "Accompagnement spécialisé et adapté"
    },
    {
      icon: Activity,
      title: "Reprise d'activité",
      description: "Après une période de sédentarité"
    },
    {
      icon: Heart,
      title: "Maladies chroniques",
      description: "Solutions thérapeutiques personnalisées"
    },
    {
      icon: Target,
      title: "Douleurs quotidiennes",
      description: "Mal de dos, tensions, stress..."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-100 via-green-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            Qui sommes-nous ?
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
        </div>

        <div className="space-y-12">
          <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
                <strong className="text-foreground">EDUCAPA</strong> est une association spécialisée dans l'accompagnement en 
                <span className="text-primary font-semibold"> Activité Physique Adaptée (APA)</span> et déployée sur tout le territoire national. 
                Nous visons à promouvoir la santé et le bien-être à travers le mouvement.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Nos interventions s'adressent aux <span className="text-foreground font-medium">particuliers, entreprises, collectivités</span> 
                et toute autre structure souhaitant intégrer une pratique physique adaptée à leurs besoins spécifiques.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground text-center mb-8">
              Nos publics
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20 bg-white/70 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Zap className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Notre conviction</h4>
                  <p className="text-muted-foreground">
                    L'activité physique est un <span className="text-primary font-medium">levier essentiel</span> pour 
                    prévenir et améliorer la santé. Nous mettons en place des programmes adaptés, 
                    encadrés par des professionnels qualifiés.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Target className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Nos objectifs</h4>
                  <p className="text-muted-foreground">
                    Réduire les douleurs, améliorer la condition physique et favoriser un mode de vie 
                    <span className="text-primary font-medium"> actif et durable</span>, tant dans la sphère personnelle que professionnelle.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=800&q=80" 
                alt="Équipe professionnelle EDUCAPA" 
                className="w-full h-[300px] object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 text-center border border-gray-200 shadow-sm">
            <p className="text-lg md:text-xl font-semibold text-foreground mb-4 flex items-center justify-center gap-2">
              <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
              Ensemble, agissons pour une meilleure santé grâce à l'Activité Physique Adaptée !
            </p>
            <button 
              onClick={scrollToContact}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg hover:bg-primary/90 transition-all duration-300 inline-flex items-center gap-2"
            >
              Commencer votre parcours
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

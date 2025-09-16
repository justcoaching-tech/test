
import { Target, Award, Users, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Adaptabilité",
      description: "Chaque programme est conçu sur mesure selon vos besoins spécifiques"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Une expertise reconnue en Activité Physique Adaptée"
    },
    {
      icon: Users,
      title: "Accompagnement",
      description: "Un suivi personnalisé tout au long de votre parcours"
    },
    {
      icon: Heart,
      title: "Bienveillance",
      description: "Une approche humaine centrée sur votre bien-être"
    }
  ];

  return (
    <section id="a-propos" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
            À propos d'EDUCAPA
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Association spécialisée dans l'accompagnement en Activité Physique Adaptée, 
            nous œuvrons sur tout le territoire national pour promouvoir la santé et le bien-être 
            à travers le mouvement.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-6">Notre mission</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                EDUCAPA a pour vocation de rendre l'activité physique accessible à tous, 
                en l'adaptant aux capacités et besoins de chaque individu. Nous croyons 
                fermement que le mouvement est un pilier fondamental de la santé et du bien-être.
              </p>
              <p>
                Notre équipe d'experts intervient auprès de tous types de publics : 
                particuliers en quête d'un accompagnement personnalisé, entreprises 
                soucieuses du bien-être de leurs collaborateurs, et collectivités 
                désireuses d'améliorer la qualité de vie de leurs citoyens.
              </p>
              <p>
                Grâce à notre réseau national, nous sommes en mesure de proposer nos 
                services partout en France, en adaptant nos interventions aux spécificités 
                locales et aux besoins particuliers de chaque structure.
              </p>
            </div>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" 
              alt="Équipe EDUCAPA" 
              className="w-full h-[400px] object-cover rounded-xl shadow-xl"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div key={index} className="text-center p-6 rounded-xl bg-gray-50 hover:shadow-lg transition-all duration-300 group">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <value.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-3">{value.title}</h4>
              <p className="text-muted-foreground">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const MentionsLegales = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <section className="py-20 mt-6" style={{ backgroundColor: "#e1f0ff" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-6">
              Mentions Légales
            </h1>
            <div className="w-24 h-1 bg-primary mx-auto"></div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Éditeur
            </h2>
            <p>
              <strong>Dénomination :</strong> EDUCAPA
              <br />
              <strong>Catégorie juridique :</strong> 9220 - Association déclarée
              <br />
              <strong>Identifiant SIREN :</strong> 945 332 328
              <br />
              <strong>Identifiant SIRET du siège :</strong> 945 332 328 00018
              <br />
              <strong>N° RNA :</strong> W332036175
              <br />
              <strong>Appartenance au champ de l’ESS :</strong> Oui
              <br />
              <strong>
                Appartenance au champ des sociétés à mission :
              </strong>{" "}
              Non
              <br />
              <strong>Activité principale exercée (APE) :</strong> 93.19Z -
              Autres activités liées au sport
              <br />
              <strong>Date de création :</strong> 13/05/2025
              <br />
              <strong>Adresse du siège :</strong> 16 PLACE DES QUINCONCES, 33000
              BORDEAUX, France
              <br />
              <strong>Courrier électronique :</strong>{" "}
              <a href="mailto:contact@educapa.fr">contact@educapa.fr</a>
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Hébergeur
            </h2>
            <p>
              <strong>Dénomination sociale :</strong> OVH
              <br />
              <strong>Site Internet :</strong>{" "}
              <a
                href="https://www.ovh.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.ovh.com
              </a>
              <br />
              <strong>Siège social :</strong> 2 rue Kellermann, 59100 Roubaix,
              France
              <br />
              <strong>Numéro de téléphone :</strong> 0820 698 765
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Conditions générales d’utilisation du Site
            </h2>
            <p>
              Les présentes conditions générales d’utilisation (« CGU ») ont
              pour objet de définir les modalités et conditions dans lesquelles
              EDUCAPA met à la disposition de ses utilisateurs (les «
              Utilisateurs ») un site Internet à l’adresse URL{" "}
              <a
                href="https://educapa.fr"
                target="_blank"
                rel="noopener noreferrer"
              >
                educapa.fr
              </a>{" "}
              (le « Site ») et les services disponibles sur le Site et la
              manière par laquelle l’Utilisateur accède au Site et utilise ses
              services.
            </p>
            <p>
              Toute connexion au Site est subordonnée au respect des présentes
              conditions. Le simple accès au Site par un Utilisateur implique
              son acceptation à l’ensemble des conditions décrites ci-après.
              Dans le cas où l’Utilisateur ne souhaiterait pas accepter tout ou
              partie des présentes CGU, il lui est demandé de renoncer
              immédiatement à tout usage du Site.
            </p>
            <p>
              EDUCAPA se réserve le droit de refuser l’accès à tout ou partie du
              Site, unilatéralement et sans notification préalable, à tout
              Utilisateur ne respectant pas les présentes CGU.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Accès au Site
            </h2>
            <p>
              Le Site est accessible gratuitement à tout Utilisateur disposant
              d’un accès à Internet. Tous les coûts afférents à l’accès au Site,
              que ce soient les frais matériels, logiciels ou d’accès à Internet
              sont exclusivement à la charge de l’Utilisateur.
            </p>
            <p>
              EDUCAPA ne peut garantir une disponibilité du Site et/ou de ses
              services, une fiabilité des transmissions et des performances en
              termes de temps de réponse ou de qualité. Il n’existe aucune
              assistance technique vis-à-vis de l’Utilisateur que ce soit par
              des moyens électroniques ou téléphoniques.
            </p>
            <p>
              La responsabilité d’EDUCAPA ne saurait être engagée en cas
              d’impossibilité d’accès à ce Site et/ou d’utilisation des
              services.
            </p>
            <p>
              Par ailleurs, EDUCAPA peut être amenée à interrompre le Site ou
              une partie des services, à tout moment sans préavis, le tout sans
              droit à indemnités. L’Utilisateur reconnaît et accepte qu’EDUCAPA
              ne soit pas responsable des interruptions, et des conséquences qui
              peuvent en découler pour l’Utilisateur ou tout tiers.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Données personnelles
            </h2>
            <p>
              Conformément à la loi Informatique et Libertés du 6 janvier 1978
              modifiée, les informations recueillies font l’objet d’un
              traitement informatique destiné à la gestion des membres et
              utilisateurs. L’Utilisateur dispose d’un droit d’accès, de
              rectification et de suppression de ses données personnelles en
              s’adressant à EDUCAPA, 16 PLACE DES QUINCONCES, 33000 BORDEAUX,
              France.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Propriété intellectuelle
            </h2>
            <p>
              La structure générale du Site ainsi que les textes, graphiques,
              images, sons et vidéos la composant, sont la propriété d’EDUCAPA
              ou de ses partenaires. Toute représentation et/ou reproduction
              et/ou exploitation partielle ou totale des contenus et services
              proposés par le Site, par quelque procédé que ce soit, sans
              l’autorisation préalable et par écrit d’EDUCAPA est strictement
              interdite et serait susceptible de constituer une contrefaçon au
              sens des articles L 335-2 et suivants du Code de la propriété
              intellectuelle.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Liens hypertextes
            </h2>
            <p>
              Le Site peut contenir des liens hypertextes vers d’autres sites
              présents sur le réseau Internet. Les liens vers ces autres
              ressources vous font quitter le Site. EDUCAPA n’est pas
              responsable du contenu de ces sites.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Informations
            </h2>
            <p>
              Les informations et/ou documents figurant sur ce Site et/ou
              accessibles par ce Site proviennent de sources considérées comme
              étant fiables. Toutefois, ces informations et/ou documents sont
              susceptibles de contenir des inexactitudes techniques et des
              erreurs typographiques.
            </p>
            <p>
              EDUCAPA se réserve le droit de les corriger, dès que ces erreurs
              sont portées à sa connaissance. Il est fortement recommandé de
              vérifier l’exactitude et la pertinence des informations et/ou
              documents mis à disposition sur ce Site.
            </p>
            <p>
              <strong>Important :</strong> À l’exception des informations
              relatives à l’identification de l’entreprise, les renseignements
              figurant dans ce document, en particulier le code APE, n’ont de
              valeur que pour les applications statistiques (décret n°2007-1888
              du 26 décembre 2007 portant approbation des nomenclatures
              d’activités françaises et de produits, paru au JO du 30 décembre
              2007).
              <br />
              <strong>Avertissement :</strong> Aucune valeur juridique n’est
              attachée à l’avis de situation.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Règles d’usage d’Internet
            </h2>
            <p>
              L’Utilisateur déclare accepter les caractéristiques et les limites
              d’Internet et, en particulier, reconnaît qu’EDUCAPA n’assume
              aucune responsabilité relative aux services accessibles par
              Internet et n’exerce aucun contrôle de quelque forme que ce soit
              sur la nature et les caractéristiques des données qui pourraient
              transiter par l’intermédiaire de son centre serveur.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Responsabilité de l’Utilisateur
            </h2>
            <p>
              L’Utilisateur est seul responsable de l’utilisation qu’il fait des
              services et contenus disponibles sur le Site. Il s’engage à ne pas
              mettre en ligne de contenus ou informations contraires aux lois et
              règlements en vigueur ou portant atteinte aux droits des tiers.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Modifications des CGU
            </h2>
            <p>
              EDUCAPA se réserve le droit de modifier, à tout moment et sans
              préavis, les présentes conditions générales d’utilisation afin de
              les adapter aux évolutions du Site et/ou de son exploitation.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Droit applicable et tribunal compétent
            </h2>
            <p>
              Les présentes CGU sont régies par le droit français. En cas de
              litige et à défaut d’accord amiable, le litige sera porté devant
              les tribunaux compétents de Bordeaux.
            </p>

            <h2 className="text-lg md:text-2xl font-bold text-foreground mb-2 mt-5">
              Contacts
            </h2>
            <p>
              Pour toute question relative aux présentes conditions
              d’utilisation du Site, vous pouvez nous écrire à l’adresse
              suivante :
              <br />
              EDUCAPA
              <br />
              16 PLACE DES QUINCONCES, 33000 BORDEAUX, France
              <br />
              ou par email :{" "}
              <a href="mailto:contact@educapa.fr">contact@educapa.fr</a>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default MentionsLegales;

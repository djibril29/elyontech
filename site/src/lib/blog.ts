/**
 * Articles du blog.
 * Pour publier un article : ajoutez un objet en tête du tableau `posts`.
 * - slug : l'adresse (/blog/mon-article), en minuscules et tirets
 * - description : 150–160 caractères, reprise par Google sous le titre
 * - body : suite de blocs (paragraphe, intertitre, liste, encadré)
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "tip"; text: string };

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string; // AAAA-MM-JJ
  category: string;
  readingMinutes: number;
  image: { src: string; alt: string };
  keywords: string[];
  /** Service lié (slug) pour le lien de conversion en fin d'article */
  service?: string;
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "videosurveillance-commerce-dakar-bien-choisir",
    title: "Vidéosurveillance pour commerce à Dakar : comment bien choisir son installation",
    description:
      "Nombre de caméras, IP ou analogique, stockage, accès à distance, coupures de courant : le guide pour équiper un commerce en vidéosurveillance au Sénégal.",
    date: "2026-11-24",
    category: "Sécurité électronique",
    readingMinutes: 6,
    image: { src: "/images/videosurveillance-dome.jpg", alt: "Caméra dôme de vidéosurveillance fixée sur un mur" },
    keywords: ["vidéosurveillance Dakar", "caméra de surveillance commerce", "installation caméra IP Sénégal"],
    service: "videosurveillance",
    body: [
      {
        type: "p",
        text: "Une boutique, une supérette ou un showroom n’a pas les mêmes besoins qu’un entrepôt. Avant de choisir du matériel, il faut partir de ce que vous voulez voir, à quel moment et depuis où. Voici les questions à se poser pour une installation de vidéosurveillance utile, et pas seulement dissuasive.",
      },
      { type: "h2", text: "1. Cartographier les zones à couvrir" },
      {
        type: "p",
        text: "La première étape est une visite du site. On repère les points sensibles : entrée principale, caisses, réserve, issues de secours, parking. Chaque zone a un objectif différent : identifier un visage à l’entrée, surveiller un geste à la caisse, détecter un passage dans la réserve.",
      },
      {
        type: "ul",
        items: [
          "Entrée et sortie : caméra capable d’identifier un visage, placée à hauteur raisonnable.",
          "Caisses : vue plongeante sur le comptoir et le tiroir-caisse.",
          "Réserve et stock : détection de mouvement en dehors des heures d’ouverture.",
          "Extérieur et parking : caméras étanches avec vision nocturne.",
        ],
      },
      { type: "h2", text: "2. Caméras IP ou analogiques ?" },
      {
        type: "p",
        text: "Les caméras IP offrent une meilleure définition, une installation sur le réseau informatique et une visualisation à distance plus simple. Elles sont aujourd’hui le choix le plus évolutif. Les systèmes analogiques restent possibles pour de petites installations, mais limitent les évolutions futures.",
      },
      { type: "h2", text: "3. Enregistrement et durée de conservation" },
      {
        type: "p",
        text: "Les images sont enregistrées sur un NVR (enregistreur réseau). Sa capacité de stockage dépend du nombre de caméras, de leur résolution et du nombre de jours de conservation souhaités. Un enregistrement déclenché sur mouvement permet de garder plus longtemps les séquences utiles.",
      },
      { type: "h2", text: "4. Anticiper les coupures de courant" },
      {
        type: "p",
        text: "Un système qui s’éteint à chaque délestage perd tout son intérêt. Un onduleur dimensionné pour l’enregistreur, le switch et les caméras permet de continuer à enregistrer pendant les coupures et protège le matériel des variations de tension.",
      },
      {
        type: "tip",
        text: "Pensez aussi à l’accès à distance : depuis votre smartphone, vous devez pouvoir voir le direct et relire un enregistrement en quelques secondes, même en déplacement.",
      },
      { type: "h2", text: "5. Respecter la vie privée de vos clients et salariés" },
      {
        type: "p",
        text: "La vidéosurveillance traite des données personnelles. Au Sénégal, la loi n° 2008-12 encadre ces traitements et la Commission de Protection des Données Personnelles (CDP) en est l’autorité de référence. Informez clairement les personnes filmées par un affichage, évitez de filmer les espaces privés et renseignez-vous auprès de la CDP sur les démarches applicables à votre installation.",
      },
      { type: "h2", text: "En résumé" },
      {
        type: "p",
        text: "Une bonne installation commence par un audit du site, se poursuit par un choix de matériel adapté à chaque zone et se termine par une configuration propre, documentée et maintenue dans le temps. C’est exactement la démarche que nous suivons chez ELYONTECH.",
      },
    ],
  },
  {
    slug: "controle-acces-entreprise-badge-code-biometrie",
    title: "Contrôle d’accès en entreprise : badge, code ou biométrie ?",
    description:
      "Badge, code, empreinte digitale ou reconnaissance faciale : avantages et limites de chaque technologie de contrôle d’accès pour sécuriser vos locaux au Sénégal.",
    date: "2026-11-10",
    category: "Sécurité électronique",
    readingMinutes: 5,
    image: { src: "/images/controle-acces-biometrique.jpg", alt: "Lecteur biométrique d’empreintes à l’entrée d’un local" },
    keywords: ["contrôle d’accès Sénégal", "lecteur biométrique entreprise", "badge d’accès bureau Dakar"],
    service: "controle-acces",
    body: [
      {
        type: "p",
        text: "Les clés se perdent, se copient et ne disent jamais qui est entré. Un système de contrôle d’accès répond à trois questions simples : qui peut entrer, où, et à quel moment. Reste à choisir la bonne technologie d’identification.",
      },
      { type: "h2", text: "Le code : simple mais partagé" },
      {
        type: "p",
        text: "Le clavier à code est économique et facile à déployer. Sa limite : un code se transmet facilement et ne permet pas de savoir précisément qui l’a utilisé. Il convient aux zones peu sensibles ou en complément d’une autre technologie.",
      },
      { type: "h2", text: "Le badge : le standard des entreprises" },
      {
        type: "p",
        text: "Chaque collaborateur dispose d’un badge personnel. En cas de perte ou de départ, on le désactive en quelques clics, sans changer de serrure. Les droits peuvent être définis par personne, par zone et par plage horaire.",
      },
      { type: "h2", text: "La biométrie : l’identification personnelle" },
      {
        type: "p",
        text: "Empreinte digitale ou reconnaissance faciale : l’identifiant ne peut être ni prêté ni perdu. La biométrie est adaptée aux zones sensibles (salle serveur, coffre, laboratoire) et au suivi des présences. Elle implique le traitement de données personnelles sensibles, à encadrer conformément à la réglementation sénégalaise.",
      },
      {
        type: "ul",
        items: [
          "Code : faible coût, faible traçabilité.",
          "Badge : bon équilibre entre coût, souplesse et traçabilité.",
          "Biométrie : traçabilité maximale, pour les zones critiques.",
        ],
      },
      { type: "h2", text: "Ce qui compte vraiment : la gestion" },
      {
        type: "p",
        text: "Au-delà du lecteur, c’est le logiciel de gestion qui fait la différence : historique des passages exportable, ajout et retrait rapide des droits, alertes en cas de porte forcée. Un système bien conçu peut aussi être relié à l’alarme intrusion et à la vidéosurveillance.",
      },
      {
        type: "tip",
        text: "Combiner les technologies est souvent la meilleure option : badge pour les accès courants, biométrie pour les zones sensibles.",
      },
    ],
  },
  {
    slug: "cablage-reseau-certifie-pourquoi-c-est-important",
    title: "Câblage réseau : pourquoi une installation propre et certifiée change tout",
    description:
      "Lenteurs, coupures, équipements instables : souvent, le problème vient du câblage. Pourquoi une infrastructure réseau testée et documentée est un investissement rentable.",
    date: "2026-10-28",
    category: "Réseaux & communication",
    readingMinutes: 5,
    image: { src: "/images/technicien-cablage.jpg", alt: "Technicien raccordant des câbles réseau dans une baie" },
    keywords: ["câblage réseau Dakar", "baie de brassage", "certification câblage informatique Sénégal"],
    service: "cablage-reseau",
    body: [
      {
        type: "p",
        text: "Caméras IP, téléphonie, Wi-Fi, ordinateurs, contrôle d’accès : tous ces équipements reposent sur le même socle, le réseau. Quand le câblage est fait à la hâte, les problèmes apparaissent vite et coûtent cher à diagnostiquer.",
      },
      { type: "h2", text: "Les symptômes d’un câblage défaillant" },
      {
        type: "ul",
        items: [
          "Connexions qui tombent sans raison apparente.",
          "Débits très inférieurs à ce que promet votre abonnement.",
          "Caméras ou téléphones IP qui redémarrent.",
          "Impossible de savoir quel câble correspond à quel bureau.",
        ],
      },
      { type: "h2", text: "Ce qu’apporte une installation professionnelle" },
      {
        type: "p",
        text: "Une infrastructure réalisée dans les règles de l’art regroupe les liaisons dans une baie de brassage, avec des câbles repérés, des cheminements propres et des prises numérotées. Chaque liaison est testée pour vérifier qu’elle atteint les performances attendues.",
      },
      { type: "h3", text: "Cuivre ou fibre optique ?" },
      {
        type: "p",
        text: "Le câble cuivre reste la référence pour relier les postes de travail. La fibre optique s’impose pour les longues distances, entre bâtiments ou entre étages, et pour les liaisons qui demandent un très haut débit.",
      },
      { type: "h2", text: "La documentation, l’oubliée des chantiers" },
      {
        type: "p",
        text: "Un schéma à jour et un dossier technique remis à la livraison font gagner des heures lors de chaque intervention future. C’est aussi ce qui vous rend indépendant : n’importe quel technicien peut reprendre l’installation.",
      },
      {
        type: "tip",
        text: "Avant d’installer vidéosurveillance ou téléphonie IP, faites auditer votre réseau : c’est souvent là que se joue la fiabilité de tout le reste.",
      },
    ],
  },
  {
    slug: "qhse-startup-senegal-par-ou-commencer",
    title: "QHSE pour startups au Sénégal : par où commencer ?",
    description:
      "Qualité, hygiène, sécurité, environnement : comment une startup peut structurer sa démarche QHSE sans s’alourdir, et se préparer aux exigences ISO 9001, 45001 et 14001.",
    date: "2026-10-14",
    category: "QHSE",
    readingMinutes: 6,
    image: { src: "/images/equipe-qhse.jpg", alt: "Équipe de startup en réunion de travail" },
    keywords: ["QHSE startup Sénégal", "ISO 9001 startup", "démarche qualité sécurité environnement"],
    service: "management-qhse",
    body: [
      {
        type: "p",
        text: "Pour une jeune entreprise, le QHSE semble souvent réservé aux grands groupes. Pourtant, les premiers clients importants, les investisseurs et les appels d’offres posent très tôt la question : comment maîtrisez-vous la qualité et les risques ?",
      },
      { type: "h2", text: "Commencer petit, mais commencer tôt" },
      {
        type: "p",
        text: "Mettre en place quelques règles simples dès le départ coûte bien moins cher que de tout reconstruire après une croissance rapide. L’objectif n’est pas de produire des classeurs, mais des pratiques que l’équipe applique réellement.",
      },
      { type: "h2", text: "Les quatre premières étapes" },
      {
        type: "ul",
        items: [
          "Diagnostic : faire l’état des lieux de vos pratiques et identifier les risques propres à votre activité.",
          "Priorisation : traiter d’abord ce qui a le plus d’impact sur vos clients et vos équipes.",
          "Procédures utiles : quelques documents courts, clairs et accessibles à tous.",
          "Sensibilisation : former l’équipe pour que la démarche vive au quotidien.",
        ],
      },
      { type: "h2", text: "ISO 9001, 45001, 14001 : à quoi correspondent-elles ?" },
      {
        type: "p",
        text: "ISO 9001 porte sur le management de la qualité, ISO 45001 sur la santé et la sécurité au travail, ISO 14001 sur le management environnemental. Une startup n’a pas besoin d’être certifiée immédiatement, mais s’inspirer de ces référentiels permet de bâtir une organisation solide et prête le jour où un client l’exige.",
      },
      {
        type: "tip",
        text: "Une démarche QHSE bien présentée est un vrai argument commercial : elle rassure vos clients et vos investisseurs sur votre capacité à grandir sans perdre le contrôle.",
      },
      { type: "h2", text: "Se faire accompagner" },
      {
        type: "p",
        text: "Un accompagnement extérieur évite les erreurs classiques : trop de documents, des procédures déconnectées du terrain, une démarche abandonnée après quelques mois. Chez ELYONTECH, nous avons conçu une offre QHSE souple et progressive, pensée pour le rythme des startups.",
      },
    ],
  },
  {
    slug: "tracking-gps-flotte-avantages-entreprise-transport",
    title: "Tracking GPS de flotte : quels bénéfices pour une entreprise de transport ?",
    description:
      "Géolocalisation en temps réel, historique des trajets, alertes de vitesse et de zone : comment le suivi GPS aide à réduire les coûts et sécuriser une flotte au Sénégal.",
    date: "2026-09-30",
    category: "Suivi GPS",
    readingMinutes: 4,
    image: { src: "/images/tracking-gps-camion.jpg", alt: "Camion de marchandises sur une autoroute" },
    keywords: ["tracking GPS Sénégal", "géolocalisation flotte véhicules", "suivi GPS camion Dakar"],
    service: "tracking-gps",
    body: [
      {
        type: "p",
        text: "Où sont mes véhicules ? Combien de temps ont duré les arrêts ? Pourquoi la consommation de carburant augmente-t-elle ? Sans outil de suivi, ces questions restent sans réponse fiable.",
      },
      { type: "h2", text: "Voir sa flotte en temps réel" },
      {
        type: "p",
        text: "Un boîtier GPS installé dans chaque véhicule transmet sa position. Depuis un ordinateur ou un smartphone, vous visualisez toute la flotte sur une carte et pouvez répondre immédiatement à un client qui demande où en est sa livraison.",
      },
      { type: "h2", text: "Des alertes qui préviennent plutôt que constater" },
      {
        type: "ul",
        items: [
          "Sortie d’une zone définie (géorepérage).",
          "Excès de vitesse.",
          "Arrêt prolongé ou utilisation hors des horaires prévus.",
        ],
      },
      { type: "h2", text: "Mieux maîtriser ses coûts" },
      {
        type: "p",
        text: "L’historique des trajets permet d’identifier les détours, d’optimiser les tournées et de suivre l’usage réel de chaque véhicule. C’est aussi un outil précieux pour planifier l’entretien et, en cas de vol, retrouver plus rapidement un véhicule.",
      },
      {
        type: "tip",
        text: "Le suivi GPS concerne aussi les engins de chantier, les groupes électrogènes et tout équipement mobile de valeur.",
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

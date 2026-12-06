export type ServiceIcon = "access" | "camera" | "alarm" | "phone" | "network" | "gps" | "qhse";

export type Service = {
  slug: string;
  title: string;
  icon: ServiceIcon;
  /** Une phrase pour les cartes */
  short: string;
  intro: string;
  items: string[];
  /** Mot-clé SEO local */
  keyword: string;
  badge?: "Nouveau" | "Bientôt disponible";
  family: "Sécurité électronique" | "Réseaux & communication" | "Suivi GPS" | "QHSE";
};

/** Photo illustrant chaque service (fichiers dans /public/images, crédits dans CREDITS.md). */
const images: Record<string, { src: string; alt: string }> = {
  "controle-acces": { src: "/images/controle-acces-biometrique.jpg", alt: "Lecteur biométrique d’empreintes et clavier à l’entrée d’un local" },
  videosurveillance: { src: "/images/videosurveillance-dome.jpg", alt: "Caméra dôme de vidéosurveillance fixée sur un mur" },
  "alarme-intrusion": { src: "/images/alarme-clavier.jpg", alt: "Clavier de centrale d’alarme rétroéclairé" },
  "telephonie-ip": { src: "/images/telephonie-ip.jpg", alt: "Collaboratrice en communication avec un casque dans un bureau" },
  "cablage-reseau": { src: "/images/technicien-cablage.jpg", alt: "Technicien raccordant des câbles réseau dans une baie" },
  "tracking-gps": { src: "/images/tracking-gps-camion.jpg", alt: "Camion de marchandises sur une autoroute" },
  "management-qhse": { src: "/images/equipe-qhse.jpg", alt: "Équipe en réunion de travail autour d’une table" },
};

export const services: (Service & { image: { src: string; alt: string } })[] = ([
  {
    slug: "controle-acces",
    title: "Contrôle d’accès",
    icon: "access",
    family: "Sécurité électronique",
    short: "Maîtrisez qui entre, où et quand.",
    intro:
      "Maîtrisez qui entre, où et quand. Nous installons des systèmes de contrôle d’accès adaptés à la taille et aux contraintes de chaque site.",
    items: [
      "Badges, cartes, codes et lecteurs biométriques",
      "Gestion des droits par personne, zone et plage horaire",
      "Historique complet des entrées et sorties, exportable",
    ],
    keyword: "contrôle d’accès au Sénégal",
  },
  {
    slug: "videosurveillance",
    title: "Vidéosurveillance",
    icon: "camera",
    family: "Sécurité électronique",
    short: "Gardez un œil sur vos locaux, jour et nuit, sur place comme à distance.",
    intro: "Gardez un œil sur vos locaux, jour et nuit, sur place comme à distance.",
    items: [
      "Caméras IP haute définition, intérieures et extérieures",
      "Enregistreurs NVR et stockage sécurisé",
      "Visualisation en direct et relecture depuis smartphone ou ordinateur",
    ],
    keyword: "vidéosurveillance au Sénégal",
  },
  {
    slug: "alarme-intrusion",
    title: "Alarme intrusion",
    icon: "alarm",
    family: "Sécurité électronique",
    short: "Détectez toute tentative d’intrusion et alertez les bonnes personnes.",
    intro: "Détectez immédiatement toute tentative d’intrusion et alertez les bonnes personnes.",
    items: [
      "Centrales, détecteurs de mouvement, contacts d’ouverture, sirènes",
      "Notifications d’alerte en temps réel",
      "Possibilité d’intégration avec la vidéosurveillance et le contrôle d’accès",
    ],
    keyword: "alarme intrusion au Sénégal",
  },
  {
    slug: "telephonie-ip",
    title: "Téléphonie IP",
    icon: "phone",
    family: "Réseaux & communication",
    short: "Une téléphonie souple, économique et évolutive.",
    intro: "Modernisez vos communications avec une téléphonie souple, économique et évolutive.",
    items: [
      "Standard IPBX et postes IP fixes ou logiciels",
      "Numéros, extensions et files d’appel personnalisés",
      "Intégration à votre réseau et à vos outils existants",
    ],
    keyword: "téléphonie IP au Sénégal",
  },
  {
    slug: "cablage-reseau",
    title: "Câblage réseau",
    icon: "network",
    family: "Réseaux & communication",
    short: "Des infrastructures propres et documentées, base de tout système fiable.",
    intro:
      "Un réseau bien câblé est la base de tout système fiable. Nous concevons et réalisons des infrastructures propres et documentées.",
    items: [
      "Câblage cuivre et fibre optique, baies de brassage",
      "Tests et certification des liaisons",
      "Schémas et dossier technique remis à la livraison",
    ],
    keyword: "câblage réseau au Sénégal",
  },
  {
    slug: "tracking-gps",
    title: "Tracking GPS",
    icon: "gps",
    family: "Suivi GPS",
    short: "Suivez vos véhicules et équipements en temps réel.",
    intro: "Suivez vos véhicules, engins et équipements en temps réel et optimisez vos déplacements.",
    items: [
      "Géolocalisation en temps réel et historique des trajets",
      "Alertes : sortie de zone, excès de vitesse, arrêt prolongé",
      "Meilleure maîtrise des coûts et de la sécurité de votre flotte",
    ],
    keyword: "tracking GPS au Sénégal",
  },
  {
    slug: "management-qhse",
    title: "Management QHSE",
    icon: "qhse",
    family: "QHSE",
    badge: "Nouveau",
    short: "Une démarche qualité, hygiène, sécurité et environnement pensée pour les startups.",
    intro:
      "Structurez votre démarche qualité, hygiène, sécurité et environnement dès le départ, sans alourdir votre organisation. Cette offre est conçue pour les startups en création ou en croissance.",
    items: [
      "Diagnostic initial et évaluation des risques",
      "Mise en place de procédures et de documents simples et utilisables",
      "Sensibilisation et formation des équipes",
      "Préparation aux exigences des clients, investisseurs et normes (ISO 9001, 45001, 14001)",
    ],
    keyword: "QHSE au Sénégal",
  },
] as Service[]).map((s) => ({ ...s, image: images[s.slug] }));

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const method = [
  { title: "Audit et visite technique", text: "Relevé des besoins et des risques sur site." },
  { title: "Étude et proposition", text: "Schéma de la solution et devis détaillé." },
  { title: "Installation", text: "Déploiement, câblage, configuration et tests." },
  { title: "Formation et livraison", text: "Remise du dossier technique et formation des utilisateurs." },
  { title: "Maintenance et support", text: "Contrats de suivi, interventions et rapports périodiques." },
];

export const arguments_ = [
  {
    title: "Une offre intégrée",
    text: "Sécurité, réseau, téléphonie, GPS et QHSE réunis chez un seul prestataire.",
  },
  {
    title: "Une approche sur mesure",
    text: "Chaque projet commence par une visite technique et une proposition adaptée.",
  },
  {
    title: "Un suivi dans la durée",
    text: "Contrats de maintenance, support et rapports d’intervention clairs.",
  },
];

export const reasons = [
  "Une expertise terrain en installation, câblage et reporting technique.",
  "Une approche intégrée : sécurité, réseau et conformité au même endroit.",
  "Des rapports d’intervention clairs à chaque étape.",
  "Une offre QHSE pensée pour les startups, souple et progressive.",
];

export const values = [
  { title: "Fiabilité", text: "Des installations qui durent et des engagements tenus." },
  { title: "Transparence", text: "Des explications simples, des devis clairs, des rapports détaillés." },
  { title: "Adaptation", text: "Une solution pensée pour votre site, pas un produit standard." },
  { title: "Évolutivité", text: "Des systèmes conçus pour accompagner votre croissance." },
];
export type ServiceItem = (typeof services)[number];

export type Sector = {
  slug: string;
  title: string;
  text: string;
  /** slugs de services recommandés */
  services: string[];
  image: { src: string; alt: string };
};

export const sectors: Sector[] = [
  {
    slug: "commerce",
    image: { src: "/images/secteur-commerce.jpg", alt: "Allées d’une grande surface" },
    title: "Commerces et grandes surfaces",
    text: "Protéger la marchandise, les caisses et les équipes, et suivre l’activité du magasin à distance.",
    services: ["videosurveillance", "alarme-intrusion", "controle-acces", "telephonie-ip"],
  },
  {
    slug: "industrie",
    image: { src: "/images/secteur-industrie.jpg", alt: "Rayonnages de stockage dans un entrepôt" },
    title: "PME, industries et entrepôts",
    text: "Sécuriser les sites étendus, contrôler les zones sensibles et fiabiliser le réseau de production.",
    services: ["controle-acces", "videosurveillance", "cablage-reseau", "alarme-intrusion"],
  },
  {
    slug: "transport",
    image: { src: "/images/tracking-gps-camion.jpg", alt: "Camion de marchandises sur une autoroute" },
    title: "Transport et logistique",
    text: "Suivre la flotte en temps réel, réduire les coûts et sécuriser les dépôts.",
    services: ["tracking-gps", "videosurveillance", "controle-acces"],
  },
  {
    slug: "education",
    image: { src: "/images/secteur-education.jpg", alt: "Élèves en classe" },
    title: "Écoles et institutions",
    text: "Maîtriser les accès, protéger les élèves et le personnel, moderniser les communications.",
    services: ["controle-acces", "videosurveillance", "telephonie-ip", "cablage-reseau"],
  },
  {
    slug: "sante",
    image: { src: "/images/secteur-sante.jpg", alt: "Médecin échangeant avec une patiente dans un couloir d’hôpital" },
    title: "Établissements de santé",
    text: "Des accès par zones, une surveillance continue et un réseau fiable pour les équipements critiques.",
    services: ["controle-acces", "cablage-reseau", "videosurveillance", "telephonie-ip"],
  },
  {
    slug: "startups",
    image: { src: "/images/equipe-qhse.jpg", alt: "Équipe de startup en réunion de travail" },
    title: "Startups en création ou en croissance",
    text: "Structurer la qualité, l’hygiène, la sécurité et l’environnement dès le départ, et équiper ses premiers locaux.",
    services: ["management-qhse", "cablage-reseau", "telephonie-ip"],
  },
];

/**
 * Réalisations et témoignages.
 * Pour publier un projet, ajoutez un objet dans `realisations`
 * (image à déposer dans /public/realisations/). La page se met à jour seule.
 */
export type Realisation = {
  title: string;
  client: string;
  sector: string;
  services: string[]; // slugs de services
  summary: string;
  image?: string; // ex. "/realisations/projet-1.jpg"
  year?: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
};

export const realisations: Realisation[] = [];

export const testimonials: Testimonial[] = [];

export const site = {
  name: 'Interact Big South Tunis',
  description: 'Découvrez les actions solidaires et les événements du club Interact Big South Tunis.',
  url: process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000'),
  facebook: 'https://www.facebook.com/share/1EkM6W4hL7/',
  instagram: 'https://www.instagram.com/interact_big_south_tunis',
};

// Texte de présentation de la page Le club.
export const clubIntro = `IBST est une association à but non lucratif.
Des jeunes entre 12 et 18 ans ont pris l’initiative de laisser un impact dans la société.
Des actions variées selon les axes du Rotary ont lieu depuis la fondation de ce club, le 14 septembre 2016.`;

// Valeur par défaut, modifiable dans l'espace membres (Réglages).
export const defaultSettings = {
  contact_email: 'interact.bst@gmail.com',
};

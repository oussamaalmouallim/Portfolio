// Source unique des coordonnées : un seul endroit à modifier.

export const EMAIL = "oussamaknouni39@gmail.com";

// Numéro affiché à l'écran.
export const TELEPHONE = "+212 6 88 90 08 61";

// Le clic sur le téléphone ouvre WhatsApp (web ou application selon l'appareil).
export const WHATSAPP_URL = "https://wa.me/212688900861";

export const GITHUB_URL = "https://github.com/oussamaalmouallim";

export const LINKEDIN_URL =
  "https://www.linkedin.com/in/oussama-al-mouallim-el-kanouni-0064a9224/";

export const EMAIL_URL = `mailto:${EMAIL}`;

// Ville affichée à l'écran ; le clic ouvre l'adresse précise dans Google Maps
// (application Maps sur téléphone, site web sur ordinateur).
export const VILLE = "Casablanca, Morocco";
export const ADRESSE = "Maarif, Rue Mohamed El Bahi, Casablanca, Morocco";
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADRESSE)}`;

// À poser sur tout lien qui part vers un autre site.
export const LIEN_EXTERNE = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

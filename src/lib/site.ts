/**
 * Configuration centrale du site.
 *
 * ================================================================
 *  À MODIFIER : remplis simplement ce bloc avec TES informations.
 *  Le nom et le prénom se mettent à jour partout (logo, titres,
 *  page À propos, mentions légales…).
 * ================================================================
 */
const PRENOM = "Benjamin";
const NOM = "DJOVITOU";
// Nom complet officiel, utilisé dans les mentions légales
const NOM_LEGAL = "Mahudjro A. Benjamin DJOVITOU";
const EMAIL = "benjamindjovitou@gmail.com";
const TELEPHONE = "+229 01 51 60 74 92"; // tel qu'affiché sur le site
const WHATSAPP = "2290151607492"; // même numéro, format international sans « + » ni espaces
const VILLE = "Parakou, Bénin";
// Ta photo : PNG détouré (fond transparent), cadré en buste, ~1200 × 1300 px, à mettre dans public/images/
const PHOTO = "/images/benjamin.png";
// Laisser un lien vide ("") pour masquer le bouton du réseau correspondant
const RESEAUX = {
  facebook: "https://www.facebook.com/share/19qTk84dj7/",
  instagram: "",
  linkedin: "",
};
/* ================================================================ */

export const site = {
  // Logo texte : « Prénom » en vert foncé + « dev » en vert citron (modifiable)
  brand: { start: PRENOM, end: "dev" },
  fullName: `${PRENOM} ${NOM}`,
  legalName: NOM_LEGAL,
  firstName: PRENOM,
  role: "Créateur de sites internet",
  location: VILLE,
  url: "https://www.exemple.com", // adresse du site une fois en ligne

  title: "Solutions web d'exception + un suivi de projet incomparable",
  description:
    "Je crée votre site ou application de A à Z, avec un suivi clair à chaque étape : devis transparent, échanges directs sur WhatsApp et corrections rapides.",
  mission: "Transformer vos idées en solutions digitales (sites, applications) qui convertissent.",

  email: EMAIL,
  phone: TELEPHONE,
  whatsapp: WHATSAPP,
  whatsappMessage: "Bonjour, j'ai un projet à discuter.",

  socials: RESEAUX,
  // Profil sur une plateforme freelance (ComeUp, Malt, Fiverr…). Laisser `href` vide pour masquer.
  marketplace: { label: "Mon profil ComeUp", href: "" },

  // Chiffres affichés dans le hero et la bande de statistiques — À REMPLACER par tes vrais chiffres
  stats: { projects: 10, years: 2, clients: 10 },

  photos: { desktop: PHOTO, mobile: PHOTO },

  // Texte de la page « À propos » — À REMPLACER par ton histoire
  about: [
    "Je suis Benjamin DJOVITOU, créateur de sites internet basé à Parakou, au Bénin. Je conçois des sites qui ne sont pas seulement beaux, mais qui apportent de vrais résultats à ceux qui les utilisent.",
    "Sites vitrines, boutiques en ligne, applications web ou pages de lancement : j'aide les entrepreneurs, les associations et les PME à se faire une place en ligne, de l'idée jusqu'à la mise en ligne.",
    "Ma façon de travailler repose sur la transparence : un devis clair, un contrat écrit, des échanges directs et votre validation à chaque étape. Et après la livraison, je reste disponible pour vous accompagner.",
  ],

  copyrightYear: 2026,
} as const;

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
] as const;

export const footerLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
] as const;

export function whatsappLink(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const brandName = `${site.brand.start} ${site.brand.end}`;

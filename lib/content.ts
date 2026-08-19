/**
 * Contenu du portfolio, en dur.
 * Pour changer un texte, un chiffre ou un lien : on édite ce fichier.
 */
export type PortfolioContent = {
  name: string;
  role: string;
  eyebrow: string;
  /** Phrase d'accroche de la page d'accueil. */
  pitch: string;
  ctaPrimary: string;
  ctaSecondary: string;

  stats: { value: number; label: string }[];

  about: {
    intro: string;
    detail: string;
    school: string;
    level: string;
    stack: string;
    status: string;
  };

  contact: {
    email: string;
    phone: string;
    github: string;
    location: string;
    cvUrl: string;
  };
};

export const CONTENT: PortfolioContent = {
  name: "Maminiaina Mercia",
  role: "Développeur fullstack web & mobile",
  eyebrow: "ENI Toliara · Master 2 Informatique",
  pitch:
    "Je conçois et développe des applications web et mobiles, du modèle de données à l'interface — React Native, Next.js, NestJS, Laravel.",
  ctaPrimary: "Voir mes projets",
  ctaSecondary: "Me contacter",

  stats: [
    { value: 10, label: "Projets livrés" },
    { value: 30, label: "Technologies" },
    { value: 3, label: "Ans d'expérience" },
  ],

  about: {
    intro:
      "Étudiant en Master 2 en Informatique à l'École Nationale d'Informatique (ENI), je développe des applications web et mobiles en autonomie complète : conception, back-end, interface et mise en production.",
    detail:
      "Expertise en structures de données, algorithmes et résolution de problèmes. Habitué aux environnements collaboratifs et aux bonnes pratiques de développement logiciel — revue de code, intégration continue, documentation.",
    school: "ENI Toliara",
    level: "Master 2",
    stack: "Next.js · React Native",
    status: "Disponible",
  },

  contact: {
    email: "merciaaina@gmail.com",
    phone: "+261 32 57 153 47",
    github: "https://github.com/aina-lang",
    location: "Fianarantsoa, Madagascar",
    cvUrl: "/CV-RAFANDEFERANA-Maminiaina-Mercia.pdf",
  },
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  stack: string[];
  color: string;
  href: string;
  live?: string;
  description: { en: string; fr: string };
  role: { en: string; fr: string };
};

export const projects: Project[] = [
  {
    slug: "cogito",
    title: "Cogito",
    category: "Startup — Cogito • Innovation Prize",
    year: "2026",
    stack: ["React", "Vite", "Realtime"],
    color: "#1AFF85",
    href: "https://github.com/LaidiMohammed/COGITO",
    live: "https://cogito-two.vercel.app",
    description: {
      en: "My startup — peer-to-peer knowledge sharing platform that turns solo study into collaborative synergy. Innovation prize winner.",
      fr: "Ma startup — plateforme collaborative peer-to-peer qui transforme l'étude individuelle en synergie d'entraide. Prix de l'innovation.",
    },
    role: { en: "Founder · Realtime", fr: "Fondateur · Temps réel" },
  },
  {
    slug: "atom-dz",
    title: "Atom DZ",
    category: "E-commerce — ATOM",
    year: "2026",
    stack: ["Next.js 16", "Leaflet", "Framer Motion"],
    color: "#E8FF42",
    href: "https://github.com/LaidiMohammed/atom-dz",
    live: "https://atom-dz.vercel.app",
    description: {
      en: "ATOM 4K TV stick — 16GB, WiFi 6, Dolby Atmos. Product page with specs, built to convert.",
      fr: "Clé TV ATOM 4K — 16Go, WiFi 6, Dolby Atmos. Page produit avec specs, conçue pour convertir.",
    },
    role: { en: "Frontend · E-commerce", fr: "Frontend · E-commerce" },
  },
  {
    slug: "sakeena-mosque",
    title: "Sakeena Mosque",
    category: "Islamic Platform — Sakeena",
    year: "2026",
    stack: ["Next.js 14", "Three.js", "Quran API"],
    color: "#1AFF85",
    href: "https://github.com/LaidiMohammed/ms",
    live: "https://riad-es-salihin.vercel.app",
    description: {
      en: "Sakeena — mosque platform (Riad Es-Salihin). Prayer times, Quran, hadiths, 3D visuals. Calm, respectful, fast.",
      fr: "Sakeena — plateforme mosquée (Riad Es-Salihin). Horaires de prière, Coran, hadiths, visuels 3D. Sobre, respectueuse, rapide.",
    },
    role: { en: "Full-stack · 3D", fr: "Full-stack · 3D" },
  },
  {
    slug: "metal-sport",
    title: "Metal Sport",
    category: "Client — Gym",
    year: "2026",
    stack: ["TypeScript", "Next.js"],
    color: "#E8FF42",
    href: "https://github.com/LaidiMohammed/metal-sport",
    live: "https://metal-sport.vercel.app",
    description: {
      en: "Gym website — brutal, strong typography, class schedule and membership. Built to convert.",
      fr: "Site de salle de sport — typographie brutale, planning des cours et abonnements. Conçu pour convertir.",
    },
    role: { en: "Design & Build", fr: "Design & Build" },
  },
  {
    slug: "kimo-karting",
    title: "Kimo Karting",
    category: "Client — E-commerce",
    year: "2026",
    stack: ["Next.js", "Tailwind", "E-commerce"],
    color: "#EDEDE8",
    href: "https://github.com/LaidiMohammed",
    live: "https://kimo-karting.vercel.app",
    description: {
      en: "Kimo Karting — collection, journal, boutiques. Bir El Djir, Oran. Nike Tech Fleece showcase built to sell.",
      fr: "Kimo Karting — collection, journal, boutiques. Bir El Djir, Oran. Vitrine Nike Tech Fleece conçue pour vendre.",
    },
    role: { en: "Design & Build", fr: "Design & Build" },
  },
  {
    slug: "bendella-school",
    title: "Bendella School",
    category: "Client — Education",
    year: "2025",
    stack: ["Next.js", "AI Chatbot", "Admin"],
    color: "#EDEDE8",
    href: "https://github.com/LaidiMohammed/BENDELLA-SCHOOL-WEB",
    live: "https://bendella-school.vercel.app",
    description: {
      en: "Bendella School — admissions, AI chatbot (/dashboard/ai), admin panel and membership/payment.",
      fr: "Bendella School — admissions, chatbot IA (/dashboard/ai), panel admin et abonnement/paiement.",
    },
    role: { en: "Design & Build", fr: "Design & Build" },
  },
  {
    slug: "dadi-prix-choc",
    title: "Dadi Prix Choc",
    category: "Client — E-commerce",
    year: "2025",
    stack: ["Next.js", "E-commerce", "TikTok"],
    color: "#FF3B30",
    href: "https://github.com/LaidiMohammed",
    live: "https://bendella-school.vercel.app",
    description: {
      en: "Dadi Prix Choc — viral waterproof brand from Bordj Bou Arréridj. 1.3M TikTok followers, 58 wilayas.",
      fr: "Dadi Prix Choc — marque virale imperméable de Bordj Bou Arréridj. 1,3M followers TikTok, 58 wilayas.",
    },
    role: { en: "Design & Build", fr: "Design & Build" },
  },
  {
    slug: "learn-with-erick",
    title: "Learn with Erick",
    category: "Education — Platform",
    year: "2025",
    stack: ["HTML", "CSS", "JS"],
    color: "#1AFF85",
    href: "https://github.com/LaidiMohammed/LEARN-WITH-ERICK",
    live: "https://laidimohammed.github.io/LEARN-WITH-ERICK/",
    description: {
      en: "E-learning platform — courses, progress and practice. Clear, accessible, fast.",
      fr: "Plateforme e-learning — cours, progression et exercices. Claire, accessible, rapide.",
    },
    role: { en: "Frontend", fr: "Frontend" },
  },
  {
    slug: "fc-sabah-oran",
    title: "FC Sabah Oran",
    category: "Client — Sport",
    year: "2025",
    stack: ["HTML", "CSS", "JS"],
    color: "#FF3B30",
    href: "https://github.com/LaidiMohammed/FC-SABAH-ORAN-WEB",
    description: {
      en: "Football club site — fixtures, squad, news. Bold, energetic, match-day ready.",
      fr: "Site de club de football — matchs, effectif, actualités. Audacieux, énergique, prêt pour le jour de match.",
    },
    role: { en: "Design & Build", fr: "Design & Build" },
  },
  {
    slug: "ia-gen",
    title: "IA-GEN",
    category: "AI — Generator",
    year: "2025",
    stack: ["JavaScript", "AI API"],
    color: "#E8FF42",
    href: "https://github.com/LaidiMohammed/IA-GEN",
    description: {
      en: "AI image generator — prompt to image with fine-grained detail control.",
      fr: "Générateur d'images IA — du prompt à l'image avec contrôle fin des détails.",
    },
    role: { en: "Frontend · AI", fr: "Frontend · IA" },
  },
];

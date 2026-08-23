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
    slug: "mobtakar",
    title: "Mobtakar",
    category: "Startup — Platform",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Vercel"],
    color: "#1AFF85",
    href: "https://github.com/LaidiMohammed/academic-communication-platform",
    live: "https://academic-communication-platform.vercel.app",
    description: {
      en: "Collaborative platform connecting students across faculties — projects, messaging, academic coordination. Built as a startup (مشروع مبتكر).",
      fr: "Plateforme collaborative qui connecte les étudiants entre facultés — projets, messagerie, coordination académique. Startup (مشروع مبتكر).",
    },
    role: { en: "Founder · Full-stack", fr: "Fondateur · Full-stack" },
  },
  {
    slug: "cogito",
    title: "Cogito",
    category: "Startup — Cogito",
    year: "2026",
    stack: ["React", "Vite", "Realtime"],
    color: "#1AFF85",
    href: "https://github.com/LaidiMohammed/COGITO",
    description: {
      en: "My startup — realtime collaboration & chat platform. Rooms, typing indicators, presence — built for student teams to ship faster.",
      fr: "Ma startup — plateforme collaborative & chat temps réel. Salons, indicateurs de saisie, présence — conçue pour que les équipes étudiantes livrent plus vite.",
    },
    role: { en: "Founder · Realtime", fr: "Fondateur · Temps réel" },
  },
  {
    slug: "atom-dz",
    title: "Atom DZ",
    category: "Web Platform — Maps",
    year: "2026",
    stack: ["Next.js 16", "Leaflet", "Framer Motion"],
    color: "#E8FF42",
    href: "https://github.com/LaidiMohammed/atom-dz",
    description: {
      en: "Interactive geo-platform for Algeria — maps, services and localization with Leaflet. Editorial UI, motion, dark premium feel.",
      fr: "Plateforme géo interactive pour l'Algérie — cartes, services et localisation avec Leaflet. UI éditoriale, motion, thème premium sombre.",
    },
    role: { en: "Frontend · Maps", fr: "Frontend · Cartes" },
  },
  {
    slug: "sakeena-mosque",
    title: "Sakeena Mosque",
    category: "Islamic App — 3D",
    year: "2026",
    stack: ["Next.js 14", "Three.js", "Quran API"],
    color: "#1AFF85",
    href: "https://github.com/LaidiMohammed/ms",
    description: {
      en: "Prayer times (adhan), Quran recitation, 40 Nawawi hadiths and 3D mosque visuals. Calm, respectful, fast.",
      fr: "Horaires de prière (adhan), récitation du Coran, 40 hadiths An-Nawawi et visuels 3D de mosquée. Sobre, respectueux, rapide.",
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
    description: {
      en: "Gym website — brutal, strong typography, class schedule and membership. Built to convert.",
      fr: "Site de salle de sport — typographie brutale, planning des cours et abonnements. Conçu pour convertir.",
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
    slug: "bendella-school",
    title: "Bendella School",
    category: "Client — Education",
    year: "2025",
    stack: ["HTML", "CSS", "JS"],
    color: "#EDEDE8",
    href: "https://github.com/LaidiMohammed/BENDELLA-SCHOOL-WEB",
    description: {
      en: "School website — admissions, news, academic presentation with editorial layout.",
      fr: "Site d'école — admissions, actualités, présentation académique avec mise en page éditoriale.",
    },
    role: { en: "Design & Build", fr: "Design & Build" },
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

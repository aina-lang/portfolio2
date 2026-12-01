'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PortfolioContent } from '../lib/content';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/** useLayoutEffect côté navigateur, useEffect au rendu serveur. */
const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const SECTIONS = [
  { id: 'apropos', label: 'À propos' },
  { id: 'competences', label: 'Compétences' },
  { id: 'projets', label: 'Projets' },
  { id: 'parcours', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
];

type Skill = { title: string; level: number; tags: string[] };

const SKILLS: Skill[] = [
  { title: 'Web & API', level: 92, tags: ['Next.js', 'ReactJS', 'NestJS', 'FastAPI', 'Laravel', 'Prisma', 'ASP.NET Minimal API', 'API REST'] },
  { title: 'Mobile', level: 90, tags: ['React Native', 'Expo', 'Flutter', 'Supabase', 'Firebase', 'App Store', 'Play Store'] },
  { title: 'Langages', level: 88, tags: ['TypeScript', 'JavaScript', 'Python', 'PHP', 'Dart', 'C', 'C#'] },
  { title: 'IA & vision', level: 80, tags: ['YOLO', 'YOLO-World', 'Vision par ordinateur', 'API Claude', 'OpenAI', 'Stable Diffusion'] },
  { title: 'Bases de données', level: 85, tags: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  { title: 'Conception', level: 82, tags: ['UML', 'Merise', 'Agile Scrum', 'Design patterns'] },
  { title: 'Déploiement', level: 80, tags: ['Docker', 'Caddy', 'VPS', 'GitHub Actions', 'GCP', 'Prometheus', 'Grafana', 'Vercel', 'DigitalOcean', 'OVH', 'O2Switch', 'IONOS', 'Hostinger', 'Tranokala'] },
  { title: 'Paiement', level: 80, tags: ['Stripe', 'Djomy', 'Lengo Pay', 'Achats intégrés Apple'] },
  { title: 'Python avancé', level: 78, tags: ['Automatisation', 'Scrapy', 'BeautifulSoup', 'Selenium', 'Sockets'] },
];

type Project = {
  id: string;
  kind: 'mobile' | 'web';
  title: string;
  client: string;
  year: string;
  stack: string;
  summary: string;
  bullets: string[];
  techs: string[];
  imgs?: string[];
  link?: string;
};

const PROJECTS: Project[] = [
  {
    id: 'digirise', kind: 'web', title: 'DigiRise Academy',
    client: 'VitalLink Guinée', year: '2026', stack: 'Next.js · NestJS',
    summary: 'Plateforme de formation en ligne : formations, packs et parcours, avec paiement mobile.',
    techs: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'JWT', 'Djomy', 'Docker', 'Caddy', 'GitHub Actions'],
    link: 'https://digirise-academy.com',
    imgs: ['/projets/digirise-accueil.png', '/projets/digirise-a-propos.png', '/projets/digirise-connexion.png'],
    bullets: [
      "Conception et réalisation d'une plateforme de formation en ligne (formations, packs, parcours)",
      'Front-end Next.js bilingue (français / anglais) et API NestJS avec Prisma et PostgreSQL',
      'Authentification JWT et double authentification pour les administrateurs',
      'Intégration du paiement mobile Djomy',
      'Déploiement sur VPS avec Docker et Caddy (HTTPS), intégration continue avec GitHub Actions',
    ],
  },
  {
    id: 'qualiopi', kind: 'web', title: 'Générateur de documents Qualiopi',
    client: 'Organisme de formation', year: '2026', stack: 'Next.js · NestJS',
    summary: "Tout le dossier Qualiopi d'un organisme de formation, généré à partir d'une saisie unique.",
    techs: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL', 'PDF', 'Word', 'Excel', 'API Claude', 'VPS'],
    imgs: ['/projets/qualiopi-accueil.png', '/projets/qualiopi-connexion.png'],
    bullets: [
      'Production de tout le dossier Qualiopi (7 critères, 32 indicateurs) à partir d’une saisie unique',
      'API NestJS avec Prisma et PostgreSQL, interface Next.js',
      'Génération de documents PDF, Word et Excel, export complet en ZIP, signature et cachet',
      'Rédaction assistée par IA (API Claude), dossiers CFA et bilans de compétences',
      'Déploiement sur VPS (Nginx, HTTPS)',
    ],
  },
  {
    id: 'sakafo', kind: 'mobile', title: 'Sakafo',
    client: 'ORION SARL — stage de fin d’études', year: '2026', stack: 'React Native · FastAPI',
    summary: "Suivi nutritionnel par IA : les calories et nutriments d'un repas estimés à partir d'une photo.",
    techs: ['React Native', 'Expo', 'FastAPI', 'PostgreSQL', 'YOLO', 'YOLO-World', 'Docker', 'VPS'],
    imgs: [
      '/projets/sakafo-accueil.jpg', '/projets/sakafo-journal.jpg',
      '/projets/sakafo-historique.jpg', '/projets/sakafo-profil.jpg',
    ],
    bullets: [
      "Application mobile qui estime les calories et les nutriments d'un repas à partir d'une photo",
      'Application React Native (Expo) et API FastAPI avec PostgreSQL',
      'Détection des aliments par vision par ordinateur : YOLO (VietFood67, YOLOv8, YOLO-World)',
      'Reconnaissance de plats malgaches, journal alimentaire, objectifs personnels et statistiques',
      'Déploiement sur VPS avec Docker et Caddy (HTTPS)',
    ],
  },
  {
    id: 'ia', kind: 'mobile', title: 'Application mobile IA — Flyers & Images',
    client: 'Hipster-Marketing France', year: '2026', stack: 'React Native · NestJS',
    summary: "Application générative orientée métier : création de flyers et d'images pilotée par l'IA.",
    techs: ['React Native', 'TailwindCSS', 'NestJS', 'MySQL', 'OpenAI', 'Stable Diffusion', 'Stripe', 'VPS'],
    imgs: [
      '/projets/hipster-creation.jpg', '/projets/hipster-styles.jpg', '/projets/hipster-resultat.jpg',
      '/projets/hipster-packs.jpg', '/projets/hipster-parrainage.jpg', '/projets/hipster-accueil.jpg',
      '/projets/hipster-connexion.jpg', '/projets/hipster-inscription.jpg',
      '/projets/hipster-mot-de-passe.jpg', '/projets/hipster-code-envoye.jpg',
    ],
    bullets: [
      "Conception et réalisation de l'application avec React Native et TailwindCSS",
      'Back-end NestJS adossé à une base de données MySQL',
      'Intégration et orchestration de modèles IA (OpenAI, Stable Diffusion)',
      'Minimisation de la consommation de tokens',
      'Mode guidé et mode libre, bibliothèque de styles de visuels',
      'Abonnements par packs via Stripe et déploiement sur VPS',
    ],
  },
  {
    id: 'farm', kind: 'mobile', title: 'Farm’eure',
    client: 'Prest Agri Services — application publiée', year: '2026', stack: 'React Native · Supabase',
    summary: "Gestion d'exploitation agricole : matériels, entretiens, parcelles, stocks et travail de l'équipe.",
    techs: ['React Native', 'Expo', 'Supabase', 'PostgreSQL', 'Hors-ligne', 'Export PDF', 'App Store', 'Play Store'],
    imgs: [
      '/projets/farmconnect-accueil.jpg', '/projets/farmconnect-materiels.jpg', '/projets/farmconnect-entretiens.jpg',
      '/projets/farmconnect-parcelles.jpg', '/projets/farmconnect-stocks.jpg', '/projets/farmconnect-fournisseurs.jpg',
    ],
    bullets: [
      "Suivi du matériel et carnet d'entretien exportable en PDF, machine par machine",
      'Parcelles, interventions et registre parcellaire prêt pour un contrôle',
      'Stocks carburant, céréales et produits phytosanitaires, chaque mouvement daté',
      "Collaborateurs invités par e-mail ou par code, avec droits et relevés d'heures",
      'Messagerie interne : photos, fichiers, messages vocaux et points GPS',
      'Consultation hors connexion, pensée pour le terrain',
    ],
  },
  {
    id: 'scan', kind: 'mobile', title: 'Scan Colis',
    client: 'Pièces et Pneu France', year: '2026', stack: 'React Native · TailwindCSS',
    summary: 'Scan de colis notifiant les clients dès la mise à disposition au retrait.',
    techs: ['React Native', 'TailwindCSS', 'API SMS/Email', 'PAX A920 Pro', 'Android 10'],
    imgs: ['/projets/scan-colis-accueil.png', '/projets/scan-colis-historique.png', '/projets/scan-colis-filtres.png'],
    bullets: [
      "Conception et réalisation de l'application de scan de bout en bout",
      'Intégration des API de notification par SMS et e-mail',
      'Mode unité et mode rafale : plus de 100 colis par session',
      'Compatibilité et installation sur terminal PAX A920 Pro (Android 10)',
    ],
  },
  {
    id: 'zintra', kind: 'mobile', title: 'Zintra',
    client: 'Application sociale', year: '2026', stack: 'React Native · Supabase',
    summary: "Réseau social d'événements : créer, partager et vivre soirées, concerts et rencontres.",
    techs: ['React Native', 'Expo', 'Supabase', 'Stripe', 'Mapbox', 'Three.js', 'Skia', 'Sentry'],
    bullets: [
      'Application Expo / React Native adossée à Supabase',
      "Fil d'actualité, stories, groupes, messagerie et appels audio/vidéo",
      "Création d'événements par format : soirée, concert, afterwork, sport, business…",
      'Billetterie et paiements via Stripe, système de récompenses',
      'Carte Mapbox, avatars 3D (react-three-fiber) et rendu graphique Skia',
      'Interface bilingue français / anglais, supervision des erreurs via Sentry',
    ],
  },
  {
    id: 'pm', kind: 'web', title: 'Plateforme de gestion de projet',
    client: 'Hipster-Marketing France', year: '2026', stack: 'Next.js · NestJS',
    summary: "Back-office de pilotage de l'agence : projets, équipes, clients, devis et facturation.",
    techs: ['Next.js', 'NestJS', 'MySQL', 'Stripe', 'VPS'],
    imgs: [
      '/projets/hipster-pm-projet.png', '/projets/hipster-pm-dashboard.png',
      '/projets/hipster-pm-employes.png', '/projets/hipster-pm-admins.png',
    ],
    bullets: [
      'Développement de la plateforme avec Next.js et NestJS',
      'Suivi des projets en tableau kanban : à faire, en cours, en révision, terminé, bloqué',
      "Gestion des administrateurs, employés et clients avec droits d'accès",
      'Devis, facturation et tableau de bord des revenus',
      'Notifications par e-mail et push, paiement Stripe, déploiement sur VPS',
    ],
  },
  {
    id: 'xtern', kind: 'web', title: 'Site vitrine XTern Pro',
    client: 'Xternpro', year: '2025', stack: 'Laravel · Filament',
    link: 'https://xternpro.com',
    summary: 'Site vitrine moderne, entièrement personnalisable par le client.',
    techs: ['Laravel', 'Filament PHP', 'MySQL'],
    imgs: ['/projets/xternpro-accueil.png', '/projets/xternpro-presentation.png', '/projets/xternpro-connexion.png'],
    bullets: [
      "Conception et réalisation d'un site vitrine moderne",
      'Développement avec Laravel et Filament PHP',
      "Mise en place d'une architecture de type CMS",
    ],
  },
  {
    id: 'gcp', kind: 'web', title: 'Architecture haute disponibilité sur GCP',
    client: 'Projet académique', year: '2026', stack: 'GCP · Grafana',
    summary: "Infrastructure résiliente et scalable sur Google Cloud Platform.",
    techs: ['GCP', 'Laravel', 'MySQL', 'Prometheus', 'Grafana'],
    bullets: [
      "Mise en place d'un cluster sur Google Cloud Platform",
      "Déploiement d'une application Laravel avec MySQL",
      'Configuration résiliente et scalable, monitoring Prometheus et Grafana',
    ],
  },
  {
    id: 'vezo', kind: 'web', title: 'Réservation de véhicules',
    client: 'Vezotours', year: '2024', stack: 'Laravel · React',
    summary: 'Plateforme de réservation de véhicules, de la conception au déploiement.',
    techs: ['Laravel', 'React', 'MySQL'],
    bullets: [
      'Conception et réalisation de la plateforme de réservation',
      'Développement fullstack avec Laravel et React',
    ],
  },
  {
    id: 'api', kind: 'web', title: 'API Todo List',
    client: 'Projet personnel', year: '2026', stack: 'ASP.NET Minimal API',
    summary: 'API REST complète, documentée via Swagger UI.',
    techs: ['C#', 'ASP.NET Minimal API', 'Swagger'],
    bullets: [
      "Conception d'une API REST (opérations CRUD)",
      'Documentation des end-points via Swagger UI',
    ],
  },
  {
    id: 'job', kind: 'web', title: 'Mise en relation recruteurs',
    client: "APRHMADA Human Cart'office", year: '2023', stack: 'Laravel',
    summary: "Plateforme web de recrutement reliant recruteurs et chercheurs d'emploi.",
    techs: ['Laravel', 'MySQL'],
    bullets: [
      "Conception et réalisation d'une plateforme web de recrutement",
      'Développement avec Laravel',
    ],
  },
];

const EDUCATION = [
  { period: '2025 — 2026', title: 'Master 2 en Informatique', place: 'ENI, Fianarantsoa', current: true },
  { period: '2024 — 2025', title: 'Master 1 en Informatique', place: 'ENI, Toliara' },
  { period: '2021 — 2024', title: 'Licence en Informatique (L1 → L3)', place: 'ENI, Toliara' },
  { period: '2022 — 2023', title: 'Certification Développeur Backend', place: 'SAYNA, Toliara' },
  { period: '2022 — 2023', title: 'Communication & Développement Personnel', place: 'Hello Elton' },
];

const LANGUAGES = [
  { name: 'Français', level: 'Courant', value: 95 },
  { name: 'Anglais', level: 'Technique', value: 70 },
  { name: 'Allemand', level: 'Basique', value: 35 },
];

const TRAITS = ["Esprit d'analyse", 'Adaptabilité', 'Curiosité technologique', 'Créativité'];

/* ------------------------------------------------------------------ */

/**
 * Nombre d'éléments par page selon la largeur de l'écran.
 * `useSyncExternalStore` garantit la même valeur au rendu serveur et à
 * l'hydratation, contrairement à un état mis à jour dans un effet.
 */
function subscribeResize(cb: () => void) {
  window.addEventListener('resize', cb);
  return () => window.removeEventListener('resize', cb);
}

function useBreakpointValue(base: number, sm: number, lg: number) {
  return useSyncExternalStore(
    subscribeResize,
    () => {
      const w = window.innerWidth;
      return w >= 1024 ? lg : w >= 640 ? sm : base;
    },
    () => base,
  );
}

type CarouselProps<T> = {
  items: T[];
  cols: [number, number, number];
  rows: [number, number, number];
  label: string;
  render: (item: T, index: number) => React.ReactNode;
};

/** Défilement horizontal paginé, avec flèches, repères et compteur. */
function Carousel<T>({ items, cols, rows, label, render }: CarouselProps<T>) {
  const colCount = useBreakpointValue(cols[0], cols[1], cols[2]);
  const rowCount = useBreakpointValue(rows[0], rows[1], rows[2]);
  const perPage = Math.max(1, colCount * rowCount);
  const pageCount = Math.max(1, Math.ceil(items.length / perPage));

  const [page, setPage] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const current = Math.min(page, pageCount - 1);

  const pages: T[][] = [];
  for (let i = 0; i < items.length; i += perPage) pages.push(items.slice(i, i + perPage));

  useEffect(() => {
    gsap.to(trackRef.current, { xPercent: -100 * current, duration: 0.6, ease: 'power3.inOut' });
  }, [current, perPage]);

  const go = (dir: number) =>
    setPage((p) => Math.min(pageCount - 1, Math.max(0, Math.min(p, pageCount - 1) + dir)));

  return (
    <div>
      <div className="overflow-hidden">
        {/* Le rail garde la largeur du conteneur ; chaque page déborde d'un écran,
            si bien qu'un décalage de 100 % correspond exactement à une page. */}
        <div ref={trackRef} className="flex w-full">
          {pages.map((group, gi) => (
            <div
              key={gi}
              className="grid w-full shrink-0 grow-0 basis-full items-stretch gap-x-8 gap-y-12 pb-1"
              style={{ gridTemplateColumns: `repeat(${colCount}, minmax(0, 1fr))` }}
              aria-hidden={gi !== current}
              inert={gi !== current}
            >
              {group.map((item, i) => render(item, gi * perPage + i))}
            </div>
          ))}
        </div>
      </div>

      {pageCount > 1 && (
        <div className="mt-10 flex items-center gap-4 border-t border-line pt-5">
          <button
            onClick={() => go(-1)}
            disabled={current === 0}
            aria-label={`${label} — page précédente`}
            className="grid h-9 w-9 place-items-center border border-line text-sm transition-colors hover:border-ink disabled:opacity-30 disabled:hover:border-line"
          >
            ←
          </button>
          <button
            onClick={() => go(1)}
            disabled={current === pageCount - 1}
            aria-label={`${label} — page suivante`}
            className="grid h-9 w-9 place-items-center border border-line text-sm transition-colors hover:border-ink disabled:opacity-30 disabled:hover:border-line"
          >
            →
          </button>

          <div className="ml-2 flex items-center gap-1.5">
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                aria-label={`${label} — page ${i + 1}`}
                aria-current={i === current ? 'true' : undefined}
                className={`h-px w-7 transition-colors ${i === current ? 'bg-accent' : 'bg-line hover:bg-muted'}`}
              />
            ))}
          </div>

          <span className="ml-auto font-mono text-xs text-muted">
            {String(current + 1).padStart(2, '0')} / {String(pageCount).padStart(2, '0')}
          </span>
        </div>
      )}
    </div>
  );
}

/**
 * Thème clair / sombre. La valeur vit sur `document.documentElement`, posée
 * avant le premier rendu par le script du gabarit ; ce magasin ne fait que
 * la lire et la basculer.
 */
const themeStore = {
  listeners: new Set<() => void>(),
  subscribe(cb: () => void) {
    themeStore.listeners.add(cb);
    return () => { themeStore.listeners.delete(cb); };
  },
  read(): 'light' | 'dark' {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  },
  toggle() {
    const next = themeStore.read() === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { window.localStorage.setItem('theme', next); } catch { /* stockage indisponible */ }
    themeStore.listeners.forEach((l) => l());
  },
};

/** Capture d'écran, avec repli sobre si le fichier manque. */
function Shot({ src, alt, label, sizes, fit = 'object-contain' }: { src?: string; alt: string; label: string; sizes: string; fit?: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <span className="absolute inset-0 grid place-items-center bg-surface-2">
        <span className="label">{label}</span>
      </span>
    );
  }
  return (
    <Image src={src} alt={alt} fill sizes={sizes} className={fit} onError={() => setFailed(true)} />
  );
}

/* ================================================================== */

export default function PortfolioClient({ data }: { data: PortfolioContent }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const formBtnRef = useRef<HTMLButtonElement>(null);

  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const theme = useSyncExternalStore(themeStore.subscribe, themeStore.read, () => 'light' as const);
  const menuRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<'mobile' | 'web'>('mobile');
  const [mobIdx, setMobIdx] = useState(0);
  const [mobShot, setMobShot] = useState(0);
  const mobRef = useRef<HTMLDivElement>(null);
  const mobScreenRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<string | null>(null);
  const [shot, setShot] = useState(0);

  const project = PROJECTS.find((p) => p.id === open) ?? null;
  const MOBILE = PROJECTS.filter((p) => p.kind === 'mobile');
  const WEB = PROJECTS.filter((p) => p.kind === 'web');

  /* ---------------- curseur + apparitions au défilement ---------------- */
  useEffect(() => {
    document.body.classList.add('has-cursor');

    const ctx = gsap.context(() => {
      // Curseur : un point net, un halo qui suit avec un léger retard.
      const dotX = gsap.quickTo(dotRef.current, 'x', { duration: 0.08, ease: 'power3' });
      const dotY = gsap.quickTo(dotRef.current, 'y', { duration: 0.08, ease: 'power3' });
      const haloX = gsap.quickTo(haloRef.current, 'x', { duration: 0.24, ease: 'power3' });
      const haloY = gsap.quickTo(haloRef.current, 'y', { duration: 0.24, ease: 'power3' });

      // Étirement dans le sens du geste : la bulle s'allonge à la vitesse du
      // déplacement, puis revient en oscillant — d'où la sensation de matière.
      const haloRot = gsap.quickTo(haloRef.current, 'rotation', { duration: 0.3, ease: 'power2' });
      const haloSX = gsap.quickTo(haloRef.current, 'scaleX', { duration: 0.3, ease: 'power2' });
      const haloSY = gsap.quickTo(haloRef.current, 'scaleY', { duration: 0.3, ease: 'power2' });

      let hovering = false;
      let lastX = -200;
      let lastY = -200;
      let settle: ReturnType<typeof setTimeout> | null = null;

      const onMove = (e: MouseEvent) => {
        dotX(e.clientX); dotY(e.clientY);
        haloX(e.clientX); haloY(e.clientY);

        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;

        if (hovering) return;

        const speed = Math.min(Math.hypot(dx, dy), 70);
        const k = speed / 70;
        haloRot((Math.atan2(dy, dx) * 180) / Math.PI);
        haloSX(1 + k * 0.6);
        haloSY(1 - k * 0.34);

        if (settle) clearTimeout(settle);
        settle = setTimeout(() => {
          gsap.to(haloRef.current, {
            scaleX: 1,
            scaleY: 1,
            duration: 1,
            ease: 'elastic.out(1, 0.32)',
          });
        }, 90);
      };
      const onOver = (e: MouseEvent) => {
        const hit = !!(e.target as HTMLElement).closest('a, button, input, textarea');
        if (hit === hovering) return;
        hovering = hit;
        // Au survol d'un élément cliquable, le disque s'élargit et le point
        // s'efface : la zone inversée devient franche.
        // Au survol, la bulle gonfle en rebondissant et reprend une forme pleine.
        gsap.to(haloRef.current, {
          scaleX: hit ? 1.55 : 1,
          scaleY: hit ? 1.55 : 1,
          rotation: hit ? 0 : '+=0',
          duration: hit ? 0.75 : 0.5,
          ease: hit ? 'elastic.out(1, 0.45)' : 'power3.out',
        });
        gsap.to(dotRef.current, { scale: hit ? 0 : 1, duration: 0.3, ease: 'power3.out' });
      };
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseover', onOver);

      // Ouverture de la page
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-intro]', { y: 26, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.1 });

      // Apparition des blocs
      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });

      // Jauges
      gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((el) => {
        gsap.fromTo(el, { scaleX: 0 }, {
          scaleX: Number(el.dataset.bar ?? 0) / 100,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        });
      });

      // Compteurs
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const target = Number(el.dataset.count ?? 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.4,
          ease: 'power2.out',
          // Dès que le compteur entre à l'écran : un déclencheur plus bas le laissait à 0 sur
          // les écrans peu hauts, où les chiffres sont tout en bas de la page d'accueil.
          scrollTrigger: { trigger: el, start: 'top bottom', once: true },
          onUpdate: () => { el.textContent = String(Math.round(obj.v)); },
        });
      });

      // Section courante dans la navigation
      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: (self) => { if (self.isActive) setActive(s.id); },
        });
      });

      return () => {
        if (settle) clearTimeout(settle);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseover', onOver);
      };
    }, rootRef);

    return () => {
      document.body.classList.remove('has-cursor');
      ctx.revert();
    };
  }, []);

  /* ---------------- menu mobile ---------------- */
  useEffect(() => {
    const el = menuRef.current;
    if (!el) return;

    if (menu) {
      gsap.set(el, { pointerEvents: 'auto' });
      gsap.timeline()
        .to(el, { autoAlpha: 1, duration: 0.28, ease: 'power2.out' })
        .fromTo(el.querySelectorAll('[data-menu-item]'),
          { y: 26, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.05, ease: 'power3.out' }, 0.06);
      document.body.style.overflow = 'hidden';
    } else {
      gsap.to(el, {
        autoAlpha: 0,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => gsap.set(el, { pointerEvents: 'none' }),
      });
      document.body.style.overflow = '';
    }

    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenu(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  /* ---------------- fiche projet : transition d'élément partagé ---------------- */
  const srcRef = useRef<HTMLElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const openProject = (id: string, e: React.MouseEvent<HTMLElement>) => {
    if (open) return;
    const thumb = e.currentTarget.querySelector<HTMLElement>('[data-thumb]');
    srcRef.current = thumb;
    rectRef.current = thumb?.getBoundingClientRect() ?? null;
    setShot(0);
    setOpen(id);
  };

  const closeProject = useCallback(() => {
    if (!open || closingRef.current) return;
    closingRef.current = true;
    const media = mediaRef.current;
    const first = rectRef.current;
    const tl = gsap.timeline({
      onComplete: () => {
        if (srcRef.current) gsap.set(srcRef.current, { autoAlpha: 1 });
        closingRef.current = false;
        setOpen(null);
      },
    });
    if (media && first) {
      const last = media.getBoundingClientRect();
      tl.to(media, {
        x: first.left + first.width / 2 - (last.left + last.width / 2),
        y: first.top + first.height / 2 - (last.top + last.height / 2),
        scaleX: first.width / last.width,
        scaleY: first.height / last.height,
        duration: 0.4,
        ease: 'power3.inOut',
      }, 0);
    }
    tl.to([veilRef.current, panelRef.current], { autoAlpha: 0, duration: 0.28, ease: 'power2.in' }, 0);
  }, [open]);

  useIsoLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const media = mediaRef.current;
    const panel = panelRef.current;
    if (!dialog || !media) return;

    document.body.style.overflow = 'hidden';
    gsap.set(dialog, { autoAlpha: 1 });
    if (srcRef.current) gsap.set(srcRef.current, { autoAlpha: 0 });

    const first = rectRef.current;
    const last = media.getBoundingClientRect();
    const tl = gsap.timeline();
    if (first) {
      tl.fromTo(media, {
        x: first.left + first.width / 2 - (last.left + last.width / 2),
        y: first.top + first.height / 2 - (last.top + last.height / 2),
        scaleX: first.width / last.width,
        scaleY: first.height / last.height,
      }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.5, ease: 'power3.inOut' }, 0);
    }
    tl.fromTo(veilRef.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, 0);
    if (panel) {
      tl.fromTo(panel, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out' }, 0.12)
        .fromTo(panel.querySelectorAll('[data-m]'), { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.04, ease: 'power3.out' }, 0.2);
    }

    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeProject(); };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      tl.kill();
    };
  }, [open, closeProject]);

  /* Vitrine mobile : cascade à chaque changement de projet */
  useEffect(() => {
    if (tab !== 'mobile' || !mobRef.current) return;
    gsap.fromTo(mobRef.current.querySelectorAll('[data-mob]'),
      { autoAlpha: 0, y: 18 },
      { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
  }, [mobIdx, tab]);

  /* Fondu de l'écran du mockup */
  useEffect(() => {
    if (!mobScreenRef.current) return;
    gsap.fromTo(mobScreenRef.current, { autoAlpha: 0.25 }, { autoAlpha: 1, duration: 0.32, ease: 'power2.out' });
  }, [mobShot, mobIdx]);

  /* fondu au changement de capture dans la fiche */
  useEffect(() => {
    if (!open || shot === 0) return;
    gsap.fromTo(mediaRef.current?.querySelector('[data-media-inner]') ?? null,
      { autoAlpha: 0.25 }, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' });
  }, [shot, open]);

  const handleForm = (e: React.FormEvent) => {
    e.preventDefault();
    const btn = formBtnRef.current;
    if (!btn) return;
    const form = e.currentTarget as HTMLFormElement;
    btn.textContent = 'Message envoyé — merci !';
    btn.disabled = true;
    setTimeout(() => {
      if (formBtnRef.current) {
        formBtnRef.current.textContent = 'Envoyer le message';
        formBtnRef.current.disabled = false;
      }
      form.reset();
    }, 3200);
  };

  const wa = data.contact.phone.replace(/[^0-9]/g, '');
  const section = 'mx-auto w-full max-w-6xl px-6 sm:px-10';
  const field = 'w-full border border-line bg-surface px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-ink';

  return (
    <div ref={rootRef}>
      {/* ---------------- Navigation ---------------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
        <div className={`${section} flex h-16 items-center justify-between gap-4`}>
          <a
            href="#accueil"
            onClick={() => setMenu(false)}
            className="font-display text-lg font-semibold tracking-tight"
          >
            Mercia<span className="text-muted">.</span>
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {SECTIONS.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className={`link-underline text-sm transition-all ${
                  active === s.id ? 'font-semibold text-ink' : 'font-normal text-muted hover:text-ink'
                }`}
              >
                {s.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => themeStore.toggle()}
              aria-label={theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
              title={theme === 'dark' ? 'Thème clair' : 'Thème sombre'}
              className="grid h-9 w-9 shrink-0 place-items-center border border-line transition-colors hover:border-ink"
            >
              {theme === 'dark' ? (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <circle cx="12" cy="12" r="4.2" />
                  <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z" strokeLinejoin="round" />
                </svg>
              )}
            </button>

            <a
              href={data.contact.cvUrl}
              download
              className="shrink-0 border border-ink bg-ink px-4 py-2 text-xs font-medium text-paper transition-colors hover:border-accent hover:bg-accent"
            >
              <span className="sm:hidden">CV</span>
              <span className="hidden sm:inline">Télécharger le CV</span>
            </a>

            {/* Bouton du menu : les deux barres se croisent à l'ouverture */}
            <button
              onClick={() => setMenu((v) => !v)}
              aria-expanded={menu}
              aria-label={menu ? 'Fermer le menu' : 'Ouvrir le menu'}
              className="relative grid h-9 w-9 place-items-center border border-line transition-colors hover:border-ink md:hidden"
            >
              <span
                className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${
                  menu ? 'rotate-45' : '-translate-y-[3px]'
                }`}
              />
              <span
                className={`absolute h-px w-4 bg-ink transition-transform duration-300 ${
                  menu ? '-rotate-45' : 'translate-y-[3px]'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* ---------------- Menu plein écran, sous la barre ---------------- */}
      <div
        ref={menuRef}
        className="pointer-events-none fixed inset-x-0 bottom-0 top-16 z-40 bg-paper opacity-0 md:hidden"
      >
        <nav className={`${section} flex h-full flex-col pt-6`}>
          <ul>
            {SECTIONS.map((s, i) => (
              <li key={s.id} data-menu-item className="border-b border-line">
                <a
                  href={`#${s.id}`}
                  onClick={() => setMenu(false)}
                  className="flex items-baseline gap-4 py-5"
                >
                  <span className="font-mono text-[0.68rem] text-muted">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`font-display text-2xl leading-none ${
                      active === s.id ? 'font-semibold text-ink' : 'font-normal text-muted'
                    }`}
                  >
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <div data-menu-item className="mt-auto pb-10 pt-8">
            <p className="label">Me joindre</p>
            <a href={`mailto:${data.contact.email}`} className="mt-3 block text-sm font-medium">
              {data.contact.email}
            </a>
            <a
              href={data.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block text-sm text-muted"
            >
              github.com/aina-lang
            </a>
          </div>
        </nav>
      </div>

      <main>
        {/* ---------------- Accueil, plein écran ---------------- */}
        <section id="accueil" className="grain relative flex min-h-[100svh] items-center overflow-hidden pt-16">
          <div className={`${section} py-16`}>
            <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
              <div>
                <p data-intro className="label">{data.eyebrow}</p>
                <h1 data-intro className="mt-5 font-display text-[clamp(2.4rem,6.5vw,4.6rem)] font-semibold leading-[1.05]">
                  {data.name}
                </h1>
                <p data-intro className="mt-3 font-display text-[clamp(1.15rem,2.4vw,1.7rem)] font-normal italic text-accent">
                  {data.role}
                </p>
                <p data-intro className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-muted">
                  {data.pitch}
                </p>

                <div data-intro className="mt-9 flex flex-wrap items-center gap-3">
                  <a href="#projets" className="border border-ink bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent">
                    {data.ctaPrimary}
                  </a>
                  <a href="#contact" className="border border-line px-6 py-3 text-sm font-medium transition-colors hover:border-ink">
                    {data.ctaSecondary}
                  </a>
                </div>

                <dl data-intro className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
                  {data.stats.map((s) => (
                    <div key={s.label}>
                      <dt className="font-display text-3xl font-semibold">
                        <span data-count={s.value}>{s.value}</span>
                      </dt>
                      <dd className="label mt-1">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div data-intro className="hidden lg:block">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
                  {/* Contour décalé : donne de la profondeur sans encadrer la photo */}
                  <div
                    className="blob animate-blob absolute inset-0 translate-x-4 translate-y-4 border border-line"
                    style={{ animationDelay: '-7s' }}
                    aria-hidden="true"
                  />
                  <div className="blob animate-blob relative h-full w-full overflow-hidden bg-surface-2">
                    <Image
                      src="/portrait.jpg"
                      alt={`Portrait de ${data.name}`}
                      fill
                      sizes="(max-width: 1024px) 0px, 380px"
                      priority
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <a href="#apropos" aria-label="Aller à la section suivante" className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <span className="label block animate-cue">Défiler ↓</span>
          </a>
        </section>

        {/* ---------------- À propos ---------------- */}
        <section id="apropos" className="rule py-24 sm:py-32">
          <div className={section}>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start lg:gap-20">
              {/* La colonne d'identité reste à l'écran pendant que le texte défile. */}
              <div data-reveal className="lg:sticky lg:top-28">
                <p className="label flex items-center gap-3"><span className="h-px w-8 bg-accent" aria-hidden="true" /><span>01</span> — À propos</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-tight">
                  Du modèle de données<br />à l&apos;écran
                </h2>

                <div className="mt-8 lg:hidden">
                  <div className="blob animate-blob relative aspect-[4/5] w-40 overflow-hidden bg-surface-2">
                    <Image src="/portrait.jpg" alt={`Portrait de ${data.name}`} fill sizes="160px" className="object-cover" />
                  </div>
                </div>

                <dl className="mt-8 space-y-3 text-sm">
                  {[
                    { k: 'École', v: data.about.school },
                    { k: 'Niveau', v: data.about.level },
                    { k: 'Stack', v: data.about.stack },
                    { k: 'Localisation', v: data.contact.location },
                    { k: 'Statut', v: data.about.status },
                  ].map((row) => (
                    <div key={row.k} className="flex items-baseline justify-between gap-6 border-b border-line pb-3">
                      <dt className="label">{row.k}</dt>
                      <dd className={row.k === 'Statut' ? 'font-medium text-accent' : 'font-medium'}>{row.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div data-reveal className="space-y-6">
                <p className="font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-relaxed">
                  {data.about.intro}
                </p>
                <p className="leading-relaxed text-muted">{data.about.detail}</p>

                <div className="rule pt-8">
                  <p className="label">Ce sur quoi je travaille</p>
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                    {[
                      ['Applications mobiles', 'React Native et Expo, publiées sur les stores.'],
                      ['Plateformes web', 'Next.js, NestJS, Laravel — du back-office au site public.'],
                      ['Données & API', 'PostgreSQL, MySQL, MongoDB, API REST documentées.'],
                      ['Mise en production', 'Docker, GitHub Actions, VPS, GCP, monitoring.'],
                    ].map(([t, d]) => (
                      <li key={t}>
                        <p className="font-medium">{t}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted">{d}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Compétences ---------------- */}
        <section id="competences" className="rule bg-surface py-24 sm:py-32">
          <div className={section}>
            <div data-reveal className="max-w-2xl">
              <p className="label flex items-center gap-3"><span className="h-px w-8 bg-accent" aria-hidden="true" /><span>02</span> — Compétences</p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-tight">
                Les outils du métier
              </h2>
            </div>

            <div className="mt-14 grid gap-x-14 gap-y-10 md:grid-cols-2">
              {SKILLS.map((s) => (
                <div key={s.title} data-reveal>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-medium">{s.title}</h3>
                    <span className="font-mono text-xs text-muted">{s.level}%</span>
                  </div>
                  <div className="mt-3 h-px w-full bg-line">
                    <div data-bar={s.level} className="h-px origin-left bg-accent" style={{ transform: 'scaleX(0)' }} />
                  </div>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5">
                    {s.tags.map((t) => (
                      <li key={t} className="font-mono text-[0.72rem] text-muted">{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- Projets ---------------- */}
        <section id="projets" className="rule py-24 sm:py-32">
          <div className={section}>
            <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="label flex items-center gap-3"><span className="h-px w-8 bg-accent" aria-hidden="true" /><span>03</span> — Projets</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-tight">
                  Sélection de réalisations
                </h2>
              </div>

              <div className="flex items-center border border-line">
                {([
                  { k: 'mobile' as const, l: 'Mobile', n: MOBILE.length },
                  { k: 'web' as const, l: 'Web & divers', n: WEB.length },
                ]).map((t) => (
                  <button
                    key={t.k}
                    onClick={() => setTab(t.k)}
                    aria-pressed={tab === t.k}
                    className={`flex items-baseline gap-2 px-5 py-2.5 text-sm transition-colors ${
                      tab === t.k ? 'bg-ink text-paper' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {t.l}
                    <span className="font-mono text-[0.65rem] opacity-60">{String(t.n).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-14">
              {tab === 'mobile' ? (
                /* Vitrine : un projet à la fois, mockup à gauche, fiche à droite */
                <div ref={mobRef}>
                  {(() => {
                    const m = MOBILE[mobIdx];
                    const shots = m.imgs ?? [];
                    const next = MOBILE[(mobIdx + 1) % MOBILE.length];
                    const goShot = (d: number) => {
                      if (!shots.length) return;
                      setMobShot((v) => (v + d + shots.length) % shots.length);
                    };
                    return (
                      <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-16">
                        <div data-mob className="mx-auto shrink-0 md:mx-0">
                          <div className="relative h-[300px] w-[139px] overflow-hidden rounded-[1.4rem] border border-line bg-surface p-1.5 shadow-sm sm:h-[420px] sm:w-[194px] sm:rounded-[1.8rem] sm:p-2">
                            <div className="relative h-full w-full overflow-hidden rounded-[1rem] bg-surface-2 sm:rounded-[1.3rem]">
                              <div ref={mobScreenRef} className="absolute inset-0">
                                <Shot
                                  key={shots[mobShot] ?? m.id}
                                  src={shots[mobShot]}
                                  alt={`Capture ${mobShot + 1} du projet ${m.title}`}
                                  label={m.stack}
                                  sizes="220px"
                                />
                              </div>
                            </div>
                          </div>

                          {shots.length > 1 && (
                            <div className="mt-4 flex items-center justify-center gap-3">
                              <button onClick={() => goShot(-1)} aria-label="Écran précédent"
                                className="grid h-8 w-8 place-items-center border border-line text-xs transition-colors hover:border-ink">←</button>
                              <span className="font-mono text-[0.7rem] text-muted">
                                {String(mobShot + 1).padStart(2, '0')} / {String(shots.length).padStart(2, '0')}
                              </span>
                              <button onClick={() => goShot(1)} aria-label="Écran suivant"
                                className="grid h-8 w-8 place-items-center border border-line text-xs transition-colors hover:border-ink">→</button>
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p data-mob className="label">{m.year} · Application mobile</p>
                          <h3 data-mob className="mt-3 font-display text-[clamp(1.4rem,3vw,2.1rem)] font-semibold leading-tight">
                            {m.title}
                          </h3>
                          <p data-mob className="mt-1 text-sm text-muted">{m.client}</p>
                          <p data-mob className="mt-5 leading-relaxed">{m.summary}</p>

                          <ul data-mob className="mt-6 space-y-2.5">
                            {m.bullets.map((b) => (
                              <li key={b} className="flex gap-3 text-sm leading-relaxed">
                                <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>

                          <ul data-mob className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5">
                            {m.techs.map((t) => (
                              <li key={t} className="font-mono text-[0.72rem] text-muted">{t}</li>
                            ))}
                          </ul>

                          {MOBILE.length > 1 && (
                            <div data-mob className="mt-9 flex items-center gap-4 border-t border-line pt-5">
                              <button
                                onClick={() => { setMobIdx((i) => (i - 1 + MOBILE.length) % MOBILE.length); setMobShot(0); }}
                                aria-label="Projet précédent"
                                className="grid h-9 w-9 place-items-center border border-line text-sm transition-colors hover:border-ink"
                              >
                                ←
                              </button>
                              <button
                                onClick={() => { setMobIdx((i) => (i + 1) % MOBILE.length); setMobShot(0); }}
                                className="group flex min-w-0 items-center gap-3 border border-line px-5 py-2.5 text-sm transition-colors hover:border-ink"
                              >
                                <span className="label">Suivant</span>
                                <span className="truncate font-medium">{next.title}</span>
                                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                              </button>
                              <span className="ml-auto font-mono text-xs text-muted">
                                {String(mobIdx + 1).padStart(2, '0')} / {String(MOBILE.length).padStart(2, '0')}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              ) : (
                /* Grille paginée : la fiche s'ouvre au clic */
                <Carousel
                  items={WEB}
                  cols={[1, 2, 3]}
                  rows={[2, 1, 1]}
                  label="Projets web"
                  render={(p) => (
                    <button
                      key={p.id}
                      onClick={(e) => openProject(p.id, e)}
                      className="group flex h-full flex-col text-left"
                      aria-label={`Ouvrir la fiche du projet ${p.title}`}
                    >
                      {/* La capture remplit la carte (coupée en bas, le haut de page reste visible)
                          et s'agrandit doucement au survol. */}
                      <div data-thumb className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border border-line bg-surface-2 transition-[border-color,box-shadow] duration-300 group-hover:border-accent group-hover:shadow-[0_12px_32px_-12px_rgba(0,0,0,0.35)]">
                        <Shot
                          src={p.imgs?.[0]}
                          alt={`Aperçu du projet ${p.title}`}
                          label={p.stack}
                          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
                          fit="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                        />
                        <span className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/10" aria-hidden="true" />
                      </div>

                      {/* Hauteurs réservées et « Détails » repoussé en bas :
                          les cartes s'alignent quel que soit le nombre de lignes. */}
                      <div className="mt-4 flex flex-1 flex-col">
                        <div className="flex items-baseline justify-between gap-4">
                          <h3 className="line-clamp-2 min-h-[3.1rem] font-display text-lg font-semibold leading-snug transition-colors group-hover:text-accent">
                            {p.title}
                          </h3>
                          <span className="shrink-0 font-mono text-xs text-muted">{p.year}</span>
                        </div>
                        <p className="mt-1 truncate text-sm text-muted">{p.client}</p>
                        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                        <span className="mt-auto inline-flex items-center gap-2 pt-4 font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent">
                          Détails
                          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                        </span>
                      </div>
                    </button>
                  )}
                />
              )}
            </div>
          </div>
        </section>

        {/* ---------------- Parcours ---------------- */}
        <section id="parcours" className="rule bg-surface py-24 sm:py-32">
          <div className={section}>
            {/* Le titre est au-dessus des deux colonnes : « Langues » démarre ainsi à la hauteur
                de la première ligne de formation (2025 — 2026), et non à celle du titre. */}
            <div data-reveal>
              <p className="label flex items-center gap-3"><span className="h-px w-8 bg-accent" aria-hidden="true" /><span>04</span> — Parcours</p>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-tight">
                Formation
              </h2>
            </div>

            <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
              <div data-reveal>
                <ol className="space-y-0">
                  {EDUCATION.map((f) => (
                    <li key={f.title} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[10rem_1fr] sm:gap-6">
                      <span className="label pt-1">{f.period}</span>
                      <span>
                        <span className="block font-medium">
                          {f.title}
                          {f.current && (
                            <span className="ml-3 align-middle font-mono text-[0.62rem] uppercase tracking-[0.14em] text-accent">
                              en cours
                            </span>
                          )}
                        </span>
                        <span className="mt-0.5 block text-sm text-muted">{f.place}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div data-reveal className="space-y-10 lg:pt-6">
                <div>
                  <p className="label">Langues</p>
                  <ul className="mt-5 space-y-4">
                    {LANGUAGES.map((l) => (
                      <li key={l.name}>
                        <div className="flex items-baseline justify-between gap-4">
                          <span className="text-sm font-medium">{l.name}</span>
                          <span className="font-mono text-xs text-muted">{l.level}</span>
                        </div>
                        <div className="mt-2 h-px w-full bg-line">
                          <div data-bar={l.value} className="h-px origin-left bg-ink" style={{ transform: 'scaleX(0)' }} />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="label">Qualités</p>
                  <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-2">
                    {TRAITS.map((t) => (
                      <li key={t} className="border border-line px-3 py-1.5 text-xs">{t}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="label">Centres d&apos;intérêt</p>
                  <p className="mt-3 text-sm text-muted">Musique · Basketball</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------------- Contact ---------------- */}
        <section id="contact" className="rule py-24 sm:py-32">
          <div className={section}>
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
              <div data-reveal>
                <p className="label flex items-center gap-3"><span className="h-px w-8 bg-accent" aria-hidden="true" /><span>05</span> — Contact</p>
                <h2 className="mt-4 font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-tight">
                  Travaillons ensemble
                </h2>
                <p className="mt-6 max-w-md leading-relaxed text-muted">
                  Un projet, un stage, une collaboration ? Écrivez-moi, je réponds rapidement —
                  depuis {data.contact.location} ou en télétravail.
                </p>

                <ul className="mt-10 space-y-0">
                  {[
                    { k: 'E-mail', v: data.contact.email, href: `mailto:${data.contact.email}` },
                    { k: 'WhatsApp', v: data.contact.phone, href: `https://wa.me/${wa}` },
                    { k: 'GitHub', v: 'github.com/aina-lang', href: data.contact.github },
                    { k: 'CV', v: 'Télécharger le PDF', href: data.contact.cvUrl },
                  ].map((c) => (
                    <li key={c.k} className="border-t border-line">
                      <a
                        href={c.href}
                        target={c.href.startsWith('http') ? '_blank' : undefined}
                        rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="group flex items-baseline justify-between gap-6 py-4"
                      >
                        <span className="label">{c.k}</span>
                        <span className="link-underline text-sm font-medium transition-colors group-hover:text-accent">
                          {c.v}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <form data-reveal onSubmit={handleForm} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="label">Nom</span>
                    <input type="text" required placeholder="Votre nom" className={`mt-2 ${field}`} />
                  </label>
                  <label className="block">
                    <span className="label">E-mail</span>
                    <input type="email" required placeholder="vous@email.com" className={`mt-2 ${field}`} />
                  </label>
                </div>
                <label className="block">
                  <span className="label">Message</span>
                  <textarea required rows={6} placeholder="Décrivez votre projet en quelques lignes…" className={`mt-2 resize-none ${field}`} />
                </label>
                <button
                  ref={formBtnRef}
                  type="submit"
                  className="w-full border border-ink bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent disabled:opacity-60"
                >
                  Envoyer le message
                </button>
                <p className="text-xs text-muted">
                  Ce formulaire est une démonstration : aucun message n&apos;est encore transmis.
                  Utilisez l&apos;e-mail ou WhatsApp pour me joindre.
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="rule py-10">
        <div className={`${section} flex flex-col items-center justify-between gap-4 text-xs text-muted sm:flex-row`}>
          <p>© 2026 RAFANDEFERANA Maminiaina Mercia</p>
          <p className="font-mono">Next.js · GSAP</p>
        </div>
      </footer>

      {/* ---------------- Fiche projet ---------------- */}
      {project && (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={project.title}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 opacity-0 sm:p-8">
          <div ref={veilRef} onClick={closeProject} className="absolute inset-0 bg-ink/70 backdrop-blur-sm" />

          <div className="relative z-10 grid max-h-full w-full max-w-5xl gap-6 overflow-y-auto thin-scroll md:grid-cols-[1.05fr_1fr] md:items-start">
            <div>
              <div
                ref={mediaRef}
                className={`relative w-full overflow-hidden border border-line bg-surface ${
                  project.kind === 'mobile' ? 'mx-auto aspect-[9/16] max-w-[15rem]' : 'aspect-[16/10]'
                }`}
              >
                <div data-media-inner className="absolute inset-0">
                  <Shot
                    key={project.imgs?.[shot] ?? project.id}
                    src={project.imgs?.[shot]}
                    alt={`Capture ${shot + 1} du projet ${project.title}`}
                    label={project.stack}
                    sizes="(max-width: 768px) 90vw, 45vw"
                  />
                </div>
              </div>

              {(project.imgs?.length ?? 0) > 1 && (
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {project.imgs!.map((src, i) => (
                    <button
                      key={src}
                      onClick={() => setShot(i)}
                      aria-label={`Capture ${i + 1}`}
                      aria-current={i === shot ? 'true' : undefined}
                      className={`h-1 w-8 transition-colors ${i === shot ? 'bg-accent' : 'bg-line hover:bg-muted'}`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div ref={panelRef} className="bg-paper p-6 sm:p-8">
              <p data-m className="label">{project.year} · {project.kind === 'mobile' ? 'Application mobile' : 'Plateforme web'}</p>
              <h3 data-m className="mt-3 font-display text-[clamp(1.4rem,3vw,2.1rem)] font-semibold leading-tight">
                {project.title}
              </h3>
              <p data-m className="mt-1 text-sm text-muted">{project.client}</p>
              <p data-m className="mt-5 leading-relaxed">{project.summary}</p>

              <ul data-m className="mt-6 space-y-2.5">
                {project.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <ul data-m className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5">
                {project.techs.map((t) => (
                  <li key={t} className="font-mono text-[0.72rem] text-muted">{t}</li>
                ))}
              </ul>

              {project.link && (
                <a
                  data-m
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent"
                >
                  Visiter le site <span aria-hidden="true">↗</span>
                </a>
              )}
            </div>
          </div>

          <button
            onClick={closeProject}
            aria-label="Fermer"
            className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center border border-line bg-paper text-lg transition-colors hover:bg-ink hover:text-paper sm:right-8 sm:top-8"
          >
            ✕
          </button>
        </div>
      )}

      {/* ---------------- Curseur ----------------
          Deux disques blancs en fusion « différence » : ils inversent les
          couleurs de ce qu'ils survolent. Le petit point, superposé au grand,
          inverse une seconde fois — il perce donc un trou net au centre. */}
      <div
        ref={haloRef}
        className="cursor-dot blob animate-blob-fast pointer-events-none fixed left-0 top-0 z-[200] -ml-[23px] -mt-[23px] h-[46px] w-[46px] bg-white mix-blend-difference will-change-transform"
      />
      <div
        ref={dotRef}
        className="cursor-dot blob pointer-events-none fixed left-0 top-0 z-[201] -ml-[5px] -mt-[5px] h-2.5 w-2.5 bg-white mix-blend-difference will-change-transform"
      />
    </div>
  );
}

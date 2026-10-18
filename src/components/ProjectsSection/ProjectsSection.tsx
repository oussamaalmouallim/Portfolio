import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useLenis } from "lenis/react";
import {
  ArrowUpRight,
  BookOpen,
  Building2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  ExternalLink,
  Github,
  Target,
  Workflow,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";
import { BorderBeam } from "../lightswind/border-beam";
import { GITHUB_URL } from "../../data/contact";
import { useMobile } from "../../lib/use-mobile";

/**
 * Le rail suit le défilement, lissé par un ressort : un cran de molette ne fait
 * pas sauter d'un projet à l'autre.
 */
const SPRING = { stiffness: 90, damping: 26, mass: 0.4, restDelta: 0.0005 };

/** Un pixel de molette pour un peu moins d'un pixel de rail. */
const ALLONGE = 1.35;

/** Portée de l'effet de profondeur, en pixels de part et d'autre du centre. */
const PORTEE = 620;

/**
 * Réserve de défilement laissée APRÈS que la dernière carte s'est centrée.
 * Sans elle, la dernière carte arrive au centre au moment où la scène rend la
 * main : elle est atteinte et déjà perdue.
 */
const PART_PAUSE = 1 / 3;

type ProjectLink = {
  label: string;
  href: string;
  /** Dépôt GitHub ou démo en ligne : l'icône et le style du bouton en dépendent. */
  kind: "github" | "demo";
};

type Project = {
  id: number;
  title: string;
  type: string;
  /** Entreprise pour laquelle le projet a été réalisé, s'il y en a une. */
  client?: string;
  icon: LucideIcon;
  accent: string;
  objective: string;
  value: string;
  stack: string[];
  /** Le premier lien est le bouton principal de la carte. */
  links: ProjectLink[];
  flagship?: boolean;
};

const REPO = `${GITHUB_URL}/`;

const projects: Project[] = [
  {
    id: 1,
    title: "Job Automation & LinkedIn Scraper",
    type: "AI SaaS · Automation",
    icon: Workflow,
    accent: "from-violet-500 to-purple-600",
    objective:
      "Automate the job search: generate LinkedIn posts with AI, scrape relevant profiles, look up job offers and adapt cover letters.",
    value:
      "One dashboard instead of hours of manual searching — the n8n scraper feeds it and every generated post is logged.",
    stack: ["React", "Vite", "Tailwind", "Node.js", "Express", "Prisma", "n8n", "OpenRouter"],
    links: [
      { label: "GitHub", href: `${REPO}job-automation-`, kind: "github" },
      { label: "Live demo", href: "https://oussamaalmouallim.github.io/job-automation-/", kind: "demo" },
    ],
    flagship: true,
  },
  {
    id: 2,
    title: "Employee Interventions Tracking System",
    type: "Field operations",
    client: "TIS",
    icon: ClipboardList,
    accent: "from-sky-500 to-cyan-500",
    objective:
      "Digitise on-site intervention reports: technician, client, location, type of intervention, nature of the problem and outcome.",
    value:
      "Reports are filled on site, summarised, saved to Supabase and exported to PDF or Excel — no more paper forms to retype.",
    stack: ["JavaScript", "HTML", "CSS", "Supabase", "jsPDF", "SheetJS"],
    links: [
      { label: "GitHub", href: `${REPO}Employee-interventions-tracking-system`, kind: "github" },
      {
        label: "Live demo",
        href: "https://oussamaalmouallim.github.io/Employee-interventions-tracking-system/",
        kind: "demo",
      },
    ],
    flagship: true,
  },
  {
    id: 3,
    title: "TIS Official Platform",
    type: "Training & documentation",
    client: "TIS",
    icon: BookOpen,
    accent: "from-fuchsia-500 to-pink-500",
    objective:
      "Train clients and technicians: home automation guides, installation procedures, wiring and device tutorials, FAQ and support requests.",
    value:
      "Access stays temporary and secure, as the company required: a new code is generated every day and emailed automatically at 7 a.m.",
    stack: ["JavaScript", "Bootstrap", "Node.js", "Express", "Nodemailer", "Firebase"],
    links: [
      { label: "Platform", href: `${REPO}TIS-PLATFORM-OFFICIAL`, kind: "github" },
      { label: "Access emails", href: `${REPO}tis-email-sendByMe`, kind: "github" },
    ],
  },
  {
    id: 4,
    title: "Employee Time Tracking System",
    type: "Workforce management",
    client: "TIS",
    icon: Clock,
    accent: "from-emerald-500 to-teal-500",
    objective:
      "Replace the physical time clock with digital clock-in and clock-out, located on the job site where the team actually works.",
    value:
      "Attendance is followed live per employee, with a timesheet summary synced to Supabase and Google Sheets, and PDF or Excel exports.",
    stack: ["JavaScript", "Supabase", "Geolocation API", "Google Sheets", "jsPDF", "SheetJS"],
    links: [{ label: "GitHub", href: `${REPO}Employee-TimeTracking-System-TIS-`, kind: "github" }],
  },
];

type Measures = {
  /** Distance dont le rail doit glisser pour centrer sa dernière carte. */
  course: number;
  /** Centre de chaque carte, en pixels depuis le bord gauche du rail. */
  centres: readonly number[];
  /** Centre de l'écran, exprimé dans le repère du rail. */
  ancre: number;
  /** La scène tient-elle dans la hauteur d'un écran ? Sinon, on ne colle pas. */
  tient: boolean;
  /** Réserve de défilement après le centrage de la dernière carte. */
  pause: number;
};

/**
 * Tout se déduit de la position réelle des cartes : aucune largeur n'est écrite
 * en dur, ajouter un projet ne demande de retoucher à rien.
 */
function useMeasures(
  rail: React.RefObject<HTMLDivElement | null>,
  fenetre: React.RefObject<HTMLDivElement | null>,
  contenu: React.RefObject<HTMLDivElement | null>,
  pied: React.RefObject<HTMLDivElement | null>,
  cards: React.MutableRefObject<(HTMLElement | null)[]>
): Measures {
  const [measures, setMeasures] = useState<Measures>({
    course: 0,
    centres: [],
    ancre: 0,
    tient: false,
    pause: 0,
  });

  useEffect(() => {
    const measure = () => {
      const r = rail.current;
      const f = fenetre.current;
      const c = contenu.current;
      if (!r || !f || !c) return;

      const cadre = f.getBoundingClientRect();

      // La hauteur se calcule pièce par pièce, jamais sur le bloc entier :
      // quand le rail ne colle pas, ses cartes s'enroulent et le bloc devient
      // bien plus haut — le collage dépendrait alors de lui-même.
      const style = getComputedStyle(c);
      const rembourrage = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      const hauteurCarte = cards.current[0]?.offsetHeight ?? 0;
      const p = pied.current;
      const hauteurPied = p ? p.offsetHeight + parseFloat(getComputedStyle(p).marginTop) : 0;
      const hauteurScene = rembourrage + hauteurCarte + hauteurPied;

      const centres = cards.current.map((card) =>
        card ? card.offsetLeft + card.offsetWidth / 2 : 0
      );
      const ancre = window.innerWidth / 2 - cadre.left;

      setMeasures({
        centres,
        ancre,
        // La course s'arrête sur le CENTRE de la dernière carte, pas sur son
        // bord droit : elle doit venir se poser au milieu de l'écran comme
        // toutes les autres.
        course: Math.max(0, (centres[centres.length - 1] ?? 0) - ancre),
        tient: hauteurScene > 0 && hauteurScene <= window.innerHeight,
        pause: Math.round(window.innerHeight * PART_PAUSE),
      });
    };

    measure();
    window.addEventListener("resize", measure);

    // Les cartes grandissent quand la police arrive : sans cette seconde
    // mesure, la course resterait celle d'avant.
    let alive = true;
    document.fonts?.ready.then(() => {
      if (alive) measure();
    });

    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    if (rail.current) observer?.observe(rail.current);
    if (fenetre.current) observer?.observe(fenetre.current);
    if (contenu.current) observer?.observe(contenu.current);
    if (pied.current) observer?.observe(pied.current);
    for (const card of cards.current) if (card) observer?.observe(card);

    return () => {
      alive = false;
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [rail, fenetre, contenu, pied, cards]);

  return measures;
}

type CardProps = {
  project: Project;
  index: number;
  /** Position du rail, en pixels. Négative : le rail part vers la gauche. */
  glissement: MotionValue<number>;
  measures: Measures;
  glisse: boolean;
  /** Layout mobile : les cartes s'empilent, pas de rail. */
  mobile: boolean;
  isActive: boolean;
  attach: (element: HTMLElement | null) => void;
};

function ProjectCard({ project, index, glissement, measures, glisse, mobile, isActive, attach }: CardProps) {
  const Icon = project.icon;

  /**
   * Distance de la carte au centre de l'écran, à tout instant. Tout l'effet de
   * profondeur en découle — et il se lit dans les deux sens, puisque c'est une
   * position et non un déclenchement.
   */
  const distance = useTransform(
    glissement,
    (x) => (measures.centres[index] ?? 0) + x - measures.ancre
  );

  const scale = useTransform(distance, [-PORTEE, 0, PORTEE], [0.92, 1, 0.92]);
  const opacity = useTransform(
    distance,
    [-PORTEE * 1.5, -PORTEE * 0.55, 0, PORTEE * 0.55, PORTEE * 1.5],
    [0.3, 0.92, 1, 0.92, 0.3]
  );
  // L'inclinaison distingue une galerie d'une simple bande : la carte se
  // présente de face au centre et se referme en s'éloignant.
  const rotateY = useTransform(distance, [-PORTEE, 0, PORTEE], [9, 0, -9]);
  // Une dérive interne plus lente que la carte : le fond ne suit jamais tout à
  // fait le premier plan.
  const driftNumber = useTransform(distance, [-PORTEE, PORTEE], [26, -26]);

  return (
    <motion.article
      ref={attach}
      className={
        mobile ? "w-full" : "shrink-0 w-[82vw] sm:w-[24rem] lg:w-[30rem]"
      }
      style={
        glisse
          ? { scale, opacity, rotateY, transformPerspective: 1400 }
          : undefined
      }
      // Sur mobile, chaque carte se révèle en arrivant dans l'écran.
      initial={mobile ? { opacity: 0, y: 34 } : undefined}
      whileInView={mobile ? { opacity: 1, y: 0 } : undefined}
      viewport={mobile ? { once: true, amount: 0.2 } : undefined}
      transition={
        mobile ? { duration: 0.55, ease: [0.16, 1, 0.3, 1] } : undefined
      }
    >
      <MagicCard
        className="h-full rounded-[2.25rem] border border-border/80 bg-card/80 shadow-xl overflow-hidden"
        gradientSize={320}
        gradientColor="rgba(139, 92, 246, 0.14)"
        gradientFrom="#8b5cf6"
        gradientTo="#38bdf8"
      >
        {/* Le faisceau fait le tour de la carte au centre de la scène ; sans
            rail, il distingue les projets phares. */}
        {(glisse ? isActive : project.flagship) && (
          // MagicCard place ses enfants dans son rembourrage (p-8) : on le
          // compense pour que le faisceau suive le vrai bord de la carte.
          <div className="pointer-events-none absolute -inset-8 rounded-[2.25rem]">
            <BorderBeam
              size={140}
              duration={7}
              colorFrom="#8b5cf6"
              colorTo="#38bdf8"
              beamBorderRadius={36}
              borderThickness={1.5}
            />
          </div>
        )}

        <div className="relative flex flex-col h-full p-5 md:p-8 gap-3.5 md:gap-5 group">
          {/* Accent glow */}
          <div
            className={`absolute -right-10 -top-10 w-40 h-40 rounded-full blur-[60px] opacity-25 bg-gradient-to-br ${project.accent} pointer-events-none transition-opacity duration-500 group-hover:opacity-40`}
          />

          {/* Header: icon orb + index */}
          <div className="flex items-start justify-between gap-4 relative z-10">
            <div className="relative w-12 h-12 md:w-16 md:h-16 shrink-0">
              <div className="absolute -inset-[2px] rounded-[1.4rem] overflow-hidden">
                <div
                  className={`absolute inset-[-60%] bg-gradient-to-r ${project.accent} ${
                    isActive ? "animate-[project-orbit_7s_linear_infinite]" : ""
                  }`}
                />
              </div>
              <div className="relative w-full h-full rounded-[1.35rem] bg-card flex items-center justify-center shadow-inner">
                <Icon className="w-6 h-6 md:w-7 md:h-7 text-primary transition-transform duration-500 group-hover:scale-110" />
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <motion.span
                aria-hidden
                className="font-mono text-2xl md:text-3xl font-extrabold text-foreground/10 leading-none select-none"
                style={glisse ? { x: driftNumber } : undefined}
              >
                {String(project.id).padStart(2, "0")}
              </motion.span>
              {project.flagship && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-[10px] font-extrabold uppercase tracking-widest text-primary">
                  <Sparkles className="w-3 h-3" /> Flagship
                </span>
              )}
            </div>
          </div>

          {/* Title + solution type */}
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground">
                {project.type}
              </span>
              {project.client && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-foreground/5 border border-foreground/10 text-[10px] font-bold uppercase tracking-widest text-foreground/80">
                  <Building2 className="w-3 h-3" /> Built for {project.client}
                </span>
              )}
            </div>
            <h3 className="text-xl md:text-[1.7rem] font-extrabold tracking-tight text-foreground mt-1.5 leading-tight">
              {project.title}
            </h3>
          </div>

          {/* Objective & value */}
          <div className="relative z-10 space-y-3 md:space-y-4 flex-1">
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                <Target className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground mb-1">
                  Objective
                </span>
                <p className="text-[13px] md:text-sm text-foreground/90 font-medium leading-relaxed">
                  {project.objective}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
              </div>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground mb-1">
                  Value delivered
                </span>
                <p className="text-[13px] md:text-sm text-muted-foreground leading-relaxed">
                  {project.value}
                </p>
              </div>
            </div>
          </div>

          {/* Stack */}
          <div className="relative z-10 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg bg-foreground/5 border border-foreground/10 text-[11px] font-semibold text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Liens : le premier est le bouton principal, les suivants restent
              discrets — chacun mène au bon dépôt ou à la bonne démo. */}
          <div className="relative z-10 flex flex-wrap gap-2">
            {project.links.map((lien, i) => {
              const LienIcon = lien.kind === "github" ? Github : ExternalLink;
              return (
                <a
                  key={lien.href}
                  href={lien.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} — ${lien.label}`}
                  className={
                    i === 0
                      ? "inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap min-w-[8.5rem] h-11 px-5 rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-[0_0_20px_rgba(139,92,246,0.25)] hover:shadow-[0_0_30px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 transition-all"
                      : "inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap min-w-[8.5rem] h-11 px-5 rounded-full glass-panel border border-foreground/15 text-foreground text-sm font-bold hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 transition-all"
                  }
                >
                  <LienIcon className="w-4 h-4" />
                  {lien.label}
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              );
            })}
          </div>
        </div>
      </MagicCard>
    </motion.article>
  );
}

export const ProjectsSection = () => {
  const piste = useRef<HTMLDivElement>(null);
  const fenetre = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const contenu = useRef<HTMLDivElement>(null);
  const pied = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const lenis = useLenis();

  const mobile = useMobile();

  const measures = useMeasures(rail, fenetre, contenu, pied, cards);

  /**
   * Deux conditions pour que le rail se colle : de quoi glisser, et une scène
   * qui tient dans la hauteur. Sinon les cartes se rangent simplement, dans le
   * même ordre.
   */
  const glisse = !mobile && measures.course > 0 && measures.tient;
  /**
   * Le rail reste sur une seule ligne tant qu'on n'a pas mesuré : sans ça, la
   * toute première passe mesurerait des cartes déjà enroulées, et la course
   * serait fausse. On ne range en grille qu'une fois la décision prise.
   */
  const enRail = glisse || (!mobile && measures.centres.length === 0);
  /** Ce que le parcours coûte en défilement, pause de fin comprise. */
  const parcours = Math.round(measures.course * ALLONGE);
  const defilement = glisse ? parcours + measures.pause : 0;
  /** Avancée à laquelle le rail est arrivé. Après, il ne bouge plus. */
  const arrivee = defilement > 0 ? parcours / defilement : 1;

  const { scrollYProgress } = useScroll({
    target: piste,
    offset: ["start start", "end end"],
  });
  const avancee = useSpring(scrollYProgress, SPRING);
  const glissement = useTransform(avancee, [0, arrivee], [0, -measures.course]);
  const remplissage = useTransform(avancee, [0, arrivee], ["0%", "100%"]);

  const [active, setActive] = useState(0);
  useMotionValueEvent(avancee, "change", (value) => {
    const parcouru = arrivee > 0 ? value / arrivee : 1;
    const rank = Math.round(Math.min(1, Math.max(0, parcouru)) * (projects.length - 1));
    setActive((previous) => (previous === rank ? previous : rank));
  });

  /** Amène la page à la position où la carte demandée est centrée. */
  const goToIndex = useCallback(
    (index: number) => {
      const track = piste.current;
      if (!track || !glisse) return;
      const clamped = Math.min(projects.length - 1, Math.max(0, index));
      const cible = (measures.centres[clamped] ?? 0) - measures.ancre;
      const ratio = measures.course > 0 ? cible / measures.course : 0;
      const top = track.getBoundingClientRect().top + window.scrollY + ratio * arrivee * defilement;
      if (lenis) lenis.scrollTo(top, { duration: 1.1 });
      else window.scrollTo({ top, behavior: "smooth" });
    },
    [glisse, measures, arrivee, defilement, lenis]
  );

  return (
    <section id="projects" className="w-full overflow-x-clip pt-24">
      {/* L'en-tête reste dans le flux : on le lit, puis on parcourt. Le tenir à
          l'écran pendant tout le glissement mangerait la hauteur dont les
          cartes ont besoin. */}
      <div className="max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3 text-center md:text-left">
              Featured <span className="text-gradient-primary">Projects</span>
            </h2>
            <p className="text-muted-foreground text-center md:text-left max-w-2xl text-base md:text-lg">
              Real tools built for real work — three of them for TIS, my former company.
              Keep scrolling — they come to you one by one.
            </p>
          </div>

          {glisse && (
            <div className="flex items-center gap-3 justify-center md:justify-end shrink-0">
              <span className="font-mono text-sm font-bold text-muted-foreground tabular-nums mr-2">
                <span className="text-primary">{String(active + 1).padStart(2, "0")}</span>
                <span className="mx-1 opacity-40">/</span>
                {String(projects.length).padStart(2, "0")}
              </span>
              <button
                onClick={() => goToIndex(active - 1)}
                disabled={active === 0}
                aria-label="Previous project"
                className="w-11 h-11 rounded-full glass-panel border border-foreground/10 flex items-center justify-center text-foreground hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 transition-all shadow-sm disabled:opacity-30 disabled:hover:translate-y-0 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => goToIndex(active + 1)}
                disabled={active === projects.length - 1}
                aria-label="Next project"
                className="w-11 h-11 rounded-full glass-panel border border-foreground/10 flex items-center justify-center text-foreground hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 transition-all shadow-sm disabled:opacity-30 disabled:hover:translate-y-0 disabled:cursor-not-allowed cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* La piste : sa hauteur est ce que le glissement consomme. */}
      <div ref={piste} style={glisse ? { height: `calc(100svh + ${defilement}px)` } : undefined}>
        <div className={glisse ? "sticky top-0 flex min-h-[100svh] items-center" : ""}>
          <div ref={contenu} className="w-full py-8">
            {/* Le rail. Sa fenêtre s'arrête sur la grille du site ; les cartes
                débordent vers la droite et se coupent au bord de l'écran —
                c'est ce débordement qui donne l'idée d'une collection qui
                continue au-delà du cadre. */}
            <div className="max-w-7xl mx-auto px-6 w-full">
              <div ref={fenetre} className="w-full">
                <motion.div
                  ref={rail}
                  className={
                    mobile
                      ? "flex flex-col items-stretch gap-6 w-full"
                      : `flex items-stretch gap-6 ${
                          enRail ? "w-max" : "w-full flex-wrap justify-center"
                        }`
                  }
                  style={glisse ? { x: glissement } : undefined}
                >
                  {projects.map((project, i) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={i}
                      glissement={glissement}
                      measures={measures}
                      glisse={glisse}
                      mobile={mobile}
                      isActive={i === active}
                      attach={(element) => {
                        cards.current[i] = element;
                      }}
                    />
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Pied de scène : le filet qui se remplit, les pastilles, le compte. */}
            <div ref={pied} className="max-w-7xl mx-auto px-6 w-full mt-7">
              {glisse && (
                <div aria-hidden className="h-px w-full overflow-hidden bg-foreground/10">
                  <motion.span
                    className="block h-full bg-gradient-to-r from-purple-500 to-sky-400"
                    style={{ width: remplissage }}
                  />
                </div>
              )}

              <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  {glisse && (
                    <div className="flex items-center gap-2">
                      {projects.map((project, i) => (
                        <button
                          key={project.id}
                          onClick={() => goToIndex(i)}
                          aria-label={`Go to ${project.title}`}
                          className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                            i === active
                              ? "w-8 bg-gradient-to-r from-purple-500 to-sky-400 shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                              : "w-2 bg-foreground/15 hover:bg-foreground/30"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                  <p className="font-mono text-sm tabular-nums text-muted-foreground">
                    {String(projects.length).padStart(2, "0")} projects
                  </p>
                </div>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full px-6 h-11 glass-panel border border-foreground/10 text-sm font-bold text-foreground hover:text-primary hover:border-primary/40 hover:-translate-y-0.5 transition-all shadow-sm"
                >
                  <Github className="w-4 h-4" />
                  See everything on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes project-orbit {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          #projects [class*="animate-[project-orbit"] { animation: none !important; }
        }
      `}} />
    </section>
  );
};

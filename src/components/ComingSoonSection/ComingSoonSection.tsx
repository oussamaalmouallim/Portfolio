import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  ImageDown,
  LayoutDashboard,
  Newspaper,
  PlayCircle,
  Puzzle,
  Rocket,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";
import { requestDemo } from "@/lib/demo";

/**
 * Où en est le produit, sans pourcentage ni date inventés :
 * - building : en cours de développement ;
 * - operational : il fonctionne, mais il n'est pas encore hébergé en ligne ;
 * - available : disponible et utilisé aujourd'hui.
 */
type Etape = "building" | "operational" | "available";

type Produit = {
  title: string;
  icon: LucideIcon;
  accent: string;
  /** Ce que fait le produit. */
  summary: string;
  /** Ce qu'il enlève de la journée de l'utilisateur. */
  value: string;
  etape: Etape;
  /** Libellé honnête du statut, affiché sur la ligne d'avancement. */
  status: string;
  /** Technologies réellement utilisées. */
  stack: string[];
};

/** Les dépôts sont privés : aucune carte ne porte de lien, chacune propose une démo. */
const enDeveloppement: Produit[] = [
  {
    title: "MySalary",
    icon: Wallet,
    accent: "from-emerald-500 to-teal-500",
    summary:
      "A budgeting application built around the pay cycle: what is left today, this week and this month, and when each savings goal will be reached.",
    value:
      "Pay cycle, fixed costs, envelopes, debts, savings goals, a yearly view and a scenario simulator — each user with a private account.",
    etape: "building",
    status: "In development · preparing production",
    stack: ["React", "TypeScript", "Fastify", "Prisma", "Zod", "TanStack Query"],
  },
  {
    title: "Job-Get",
    icon: Briefcase,
    accent: "from-sky-500 to-cyan-500",
    summary:
      "A SaaS job-search platform: it searches job boards from one screen, tailors the CV to each offer, finds LinkedIn contacts and tracks every application. French interface, built on the open-source JobOps.",
    value: "The search, the tailored CV and the follow-up in one place, instead of scattered across boards and spreadsheets.",
    etape: "building",
    status: "In development",
    stack: ["TypeScript", "Docker", "Caddy", "CI/CD"],
  },
  {
    title: "TeachMe",
    icon: GraduationCap,
    accent: "from-fuchsia-500 to-pink-500",
    summary:
      "An e-learning platform that follows the official Moroccan school curriculum, starting with primary school; middle and high school come after.",
    value: "Each student knows what to do now, why, and what they have actually learned.",
    etape: "building",
    status: "In development · design phase",
    stack: ["React", "TypeScript", "Vite"],
  },
];

const operationnels: Produit[] = [
  {
    title: "LucidNews",
    icon: Newspaper,
    accent: "from-indigo-500 to-blue-500",
    summary:
      "A tech watch and IT newsletter: it monitors nine kinds of sources, filters out the noise, checks how reliable each story is, then summarises it in English and French.",
    value:
      "Every story is labelled Confirmed, Reliable, Unverified or Rumour — an unconfirmed one is always flagged as such.",
    etape: "operational",
    status: "Operational · not hosted yet",
    stack: ["Python", "LLM APIs", "React", "Docker"],
  },
  {
    title: "ShopSnap",
    icon: ImageDown,
    accent: "from-amber-500 to-orange-500",
    summary:
      "A local web page that saves photos, videos, Reels and carousels from Instagram and Facebook pages in their original quality, for online shop owners building a library of product visuals.",
    value: "Nothing is saved before you have seen the preview and clicked: you decide what goes in the folder.",
    etape: "operational",
    status: "Operational · not hosted yet",
    stack: ["TypeScript", "Docker", "yt-dlp", "instaloader"],
  },
  {
    title: "PaperclipIT",
    icon: LayoutDashboard,
    accent: "from-violet-500 to-purple-600",
    summary:
      "A control plane for an IT team, built on the open-source Paperclip: where each project stands, what each developer shipped, what AI and IT cost, whether the apps are up, and where the accesses are kept.",
    value: "One place to see the state of every project, instead of asking around.",
    etape: "operational",
    status: "Operational · not hosted yet",
    stack: ["Node.js", "React", "TypeScript"],
  },
];

const disponibles: Produit[] = [
  {
    title: "StackLLM Skills",
    icon: Puzzle,
    accent: "from-cyan-500 to-sky-500",
    summary:
      "A library of 18 skills for Claude Code: frontend, quality and production, documentation and career. Each skill takes a whole task, from analysis to a checked deliverable.",
    value: "A task that follows a rule is done once, then reused the next week.",
    etape: "available",
    status: "Available",
    stack: ["Claude Code", "Python", "Node.js"],
  },
];

const groupes = [
  {
    titre: "In development",
    texte: "Being built right now.",
    produits: enDeveloppement,
  },
  {
    titre: "Operational · hosting next",
    texte: "They run today, and will go online once hosted.",
    produits: operationnels,
  },
  {
    titre: "Available",
    texte: "In use today.",
    produits: disponibles,
  },
];

export const ComingSoonSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="coming-soon" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-extrabold uppercase tracking-widest text-primary mb-5 shadow-sm">
          {/* Point qui respire : signale que ça avance en ce moment. */}
          <span className="relative flex w-2 h-2">
            <span className="absolute inset-0 rounded-full bg-primary animate-[soon-ping_2.4s_ease-out_infinite]" />
            <span className="relative w-2 h-2 rounded-full bg-primary" />
          </span>
          StackLLM · Building next
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Coming <span className="text-gradient-primary">Soon</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          The StackLLM products on my bench — what each one is built to do, and where it honestly
          stands today. Their repositories are private, so each one comes with a demo on request.
          No launch dates until they are real.
        </p>
      </motion.div>

      {groupes.map((groupe, g) => (
        <div key={groupe.titre} className={g === 0 ? "" : "mt-16"}>
          <div className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h3 className="text-lg font-bold tracking-tight text-foreground">{groupe.titre}</h3>
            <p className="text-sm text-muted-foreground">{groupe.texte}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {groupe.produits.map((projet, j) => {
              const i = groupes.slice(0, g).reduce((n, gr) => n + gr.produits.length, 0) + j;
              const Icon = projet.icon;
              return (
                  <motion.div
                    key={projet.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: (i % 2) * 0.1, duration: 0.5 }}
                    viewport={{ once: true, amount: 0.1 }}
                  >
                    <MagicCard
                      className="h-full p-8 rounded-[2rem] border border-border/80 bg-card/80"
                      gradientSize={300}
                      gradientColor="rgba(139, 92, 246, 0.12)"
                      gradientFrom="#8b5cf6"
                      gradientTo="#38bdf8"
                    >
                      <div className="relative flex flex-col h-full gap-6 group">
                        {/* Halo d'accent */}
                        <div
                          className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-[55px] opacity-25 bg-gradient-to-br ${projet.accent} pointer-events-none transition-opacity duration-500 group-hover:opacity-45`}
                        />

                        <div className="relative z-10 flex items-start justify-between gap-4">
                          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                            <Icon className="w-7 h-7 text-primary" />
                          </div>
                          <span className="font-mono text-4xl font-extrabold text-foreground/[0.06] leading-none select-none">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        <div className="relative z-10">
                          <h3 className="text-xl font-bold mb-3 text-foreground tracking-tight leading-snug">
                            {projet.title}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed text-base">
                            {projet.summary}
                          </p>
                        </div>

                        <div className="relative z-10 mt-auto space-y-4">
                          <div className="p-3 rounded-2xl bg-muted/40 border border-border/50">
                            <span className="block text-[9px] font-extrabold uppercase tracking-widest text-muted-foreground mb-1">
                              What it takes off the table
                            </span>
                            <span className="block text-xs font-bold text-foreground leading-relaxed">
                              {projet.value}
                            </span>
                          </div>

                          {projet.stack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {projet.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="px-2 py-0.5 rounded-md bg-foreground/5 border border-foreground/10 text-[10px] font-semibold text-muted-foreground"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Ligne d'avancement : un reflet qui passe, sans pourcentage inventé.
                              Pour un produit prévu, la ligne reste immobile. */}
                          <div className="flex items-center gap-3">
                            <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary shrink-0">
                              {projet.status}
                            </span>
                            <span className="relative flex-1 h-[3px] rounded-full bg-muted/70 overflow-hidden">
                              <span
                                className={`absolute inset-y-0 rounded-full bg-gradient-to-r ${projet.accent} animate-[soon-sweep_2.8s_ease-in-out_infinite] ${
                                  projet.etape === "available" ? "w-full" : projet.etape === "operational" ? "w-2/3" : "w-1/3"
                                }`}
                                style={{ animationDelay: `${i * 0.35}s` }}
                              />
                            </span>
                          </div>

                          <button
                            onClick={() => requestDemo(projet.title)}
                            className="inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors cursor-pointer w-max"
                          >
                            <PlayCircle className="w-4 h-4 text-primary" /> Request a demo
                          </button>
                        </div>
                      </div>
                    </MagicCard>
                  </motion.div>
              );
            })}
          </div>
        </div>
      ))}

      {/* CTA de section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <button
          onClick={scrollToContact}
          className="rounded-full px-7 h-12 bg-primary text-primary-foreground font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:-translate-y-1 cursor-pointer"
        >
          <Rocket className="w-4 h-4" /> Build one of these with me
        </button>
        <p className="text-sm text-muted-foreground text-center">
          If one of them matches what you need, it can be built for your case first.
        </p>
      </motion.div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes soon-ping {
          0% { transform: scale(1); opacity: 0.7; }
          70% { transform: scale(2.4); opacity: 0; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes soon-sweep {
          0% { left: -35%; }
          100% { left: 100%; }
        }
        @media (prefers-reduced-motion: reduce) {
          #coming-soon [class*="animate-[soon-"] { animation: none; }
          #coming-soon [class*="animate-[soon-sweep"] { left: 0; }
        }
      `,
        }}
      />
    </section>
  );
};

export default ComingSoonSection;

import { motion } from "framer-motion";
import {
  GraduationCap,
  Newspaper,
  Rocket,
  ShoppingBag,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";

/**
 * Où en est le produit, sans pourcentage ni date inventés :
 * - built : développé, mise en production en préparation ;
 * - building : en cours de développement ;
 * - next : prévu, le prochain sur la liste.
 */
type Etape = "built" | "building" | "next";

type ProjetAVenir = {
  title: string;
  icon: LucideIcon;
  accent: string;
  building: string;
  value: string;
  etape: Etape;
  /** Libellé honnête du statut, affiché sur la ligne d'avancement. */
  status: string;
  /** Technologies réellement utilisées ; vide tant que rien n'est figé. */
  stack: string[];
};

const projets: ProjetAVenir[] = [
  {
    title: "MySalary",
    icon: Wallet,
    accent: "from-emerald-500 to-teal-500",
    building:
      "A personal finance assistant built around the salary: what is left today, this week and this month, and when each savings goal will be reached.",
    value:
      "Pay cycle, fixed costs, envelopes, debts, savings goals, a yearly view and a scenario simulator — each user with a private account.",
    etape: "built",
    status: "Built · preparing production",
    stack: ["React", "TypeScript", "Fastify", "Prisma", "Zod", "TanStack Query"],
  },
  {
    title: "LucidNews",
    icon: Newspaper,
    accent: "from-sky-500 to-cyan-500",
    building:
      "A tech watch and IT newsletter: it monitors the sources that matter, filters out the noise, checks how reliable each story is, then summarises it in English and French.",
    value:
      "Every story is labelled Confirmed, Reliable, Unverified or Rumour — an unconfirmed one is always flagged as such.",
    etape: "building",
    status: "In development · phase 1",
    stack: ["Python", "LLM APIs", "React", "Docker"],
  },
  {
    title: "E-commerce Platform",
    icon: ShoppingBag,
    accent: "from-violet-500 to-purple-600",
    building: "A full-stack e-commerce platform with automation built into it, not added on top.",
    value: "Running the shop stops meaning repeating the same steps every day.",
    etape: "building",
    status: "In development",
    stack: [],
  },
  {
    title: "Teaching Platform",
    icon: GraduationCap,
    accent: "from-fuchsia-500 to-pink-500",
    building: "An e-learning platform for primary, middle and high school students.",
    value: "Lessons for every school level in one place, instead of scattered across files and chats.",
    etape: "next",
    status: "Next in line",
    stack: [],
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
          stands today. No launch dates until they are real.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projets.map((projet, i) => {
          const Icon = projet.icon;
          return (
            <motion.div
              key={projet.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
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
                      {projet.building}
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
                        {projet.etape === "next" ? (
                          <span className={`absolute inset-y-0 left-0 w-[12%] rounded-full bg-gradient-to-r ${projet.accent} opacity-60`} />
                        ) : (
                          <span
                            className={`absolute inset-y-0 rounded-full bg-gradient-to-r ${projet.accent} animate-[soon-sweep_2.8s_ease-in-out_infinite] ${
                              projet.etape === "built" ? "w-2/3" : "w-1/3"
                            }`}
                            style={{ animationDelay: `${i * 0.35}s` }}
                          />
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          );
        })}
      </div>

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

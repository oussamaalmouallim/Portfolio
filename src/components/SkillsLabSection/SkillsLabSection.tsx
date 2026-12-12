import { motion } from "framer-motion";
import { ArrowRight, LayoutTemplate, Puzzle, Sparkles, Wand2, type LucideIcon } from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";

type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
  input: string;
  output: string;
  accent: string;
  cta: string;
};

const capabilities: Capability[] = [
  {
    icon: LayoutTemplate,
    title: "From a design to a live interface",
    description:
      "A mockup, a screenshot or a template export becomes a working front-end — the layout of the reference, rebuilt in your own design system, without the slicing phase in between.",
    input: "A design image",
    output: "A working interface",
    accent: "from-violet-500 to-purple-600",
    cta: "Talk about it",
  },
  {
    icon: Wand2,
    title: "From a reference to the same interaction",
    description:
      "Point at an experience you like and get that behaviour in your own project — the real timings and scroll distances read from the source, not an approximation that feels almost right.",
    input: "A site you like",
    output: "The same feel, in your project",
    accent: "from-sky-500 to-cyan-500",
    cta: "Talk about it",
  },
  {
    icon: Puzzle,
    title: "From a repetitive task to a reusable skill",
    description:
      "Any task that follows a rule can become a specialized skill, built around the way your team already works — so it is run again next week instead of being redone by hand.",
    input: "A repetitive task",
    output: "A reusable skill",
    accent: "from-fuchsia-500 to-pink-500",
    cta: "Describe your task",
  },
];

export const SkillsLabSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="toolkit" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-extrabold uppercase tracking-widest text-primary mb-5 shadow-sm">
          <Sparkles className="w-3.5 h-3.5" /> What sets me apart
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Specialized <span className="text-gradient-primary">AI Skills</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Beyond the workflows, I build my own AI skills: small specialized engines that take one job
          off the table and hand back a finished result.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {capabilities.map((capability, i) => {
          const Icon = capability.icon;
          return (
            <motion.div
              key={capability.title}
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
                  {/* Accent glow */}
                  <div
                    className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-[55px] opacity-25 bg-gradient-to-br ${capability.accent} pointer-events-none transition-opacity duration-500 group-hover:opacity-45`}
                  />

                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-3 text-foreground tracking-tight leading-snug">
                      {capability.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {capability.description}
                    </p>
                  </div>

                  {/* Input → Output flow */}
                  <div className="relative z-10 flex items-center gap-3 p-3 rounded-2xl bg-muted/40 border border-border/50 mt-auto">
                    <span className="flex-1 text-center">
                      <span className="block text-[9px] font-extrabold uppercase tracking-widest text-muted-foreground mb-0.5">
                        You give
                      </span>
                      <span className="block text-xs font-bold text-foreground">
                        {capability.input}
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-primary shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    <span className="flex-1 text-center">
                      <span className="block text-[9px] font-extrabold uppercase tracking-widest text-muted-foreground mb-0.5">
                        You get
                      </span>
                      <span className="block text-xs font-bold text-primary">
                        {capability.output}
                      </span>
                    </span>
                  </div>

                  {/* Card CTA */}
                  <button
                    onClick={scrollToContact}
                    className="relative z-10 inline-flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors cursor-pointer w-max"
                  >
                    {capability.cta}
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </div>
              </MagicCard>
            </motion.div>
          );
        })}
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-10 mx-auto max-w-3xl text-center text-sm text-muted-foreground leading-relaxed"
      >
        My strongest skills so far: <span className="font-semibold text-foreground">CloneMe</span> (a whole
        site rebuilt as a runnable project), <span className="font-semibold text-foreground">UI Stealer</span>{" "}
        (a design image rebuilt as an interface) and{" "}
        <span className="font-semibold text-foreground">Animation Stealer</span> (a scroll or reveal
        behaviour reproduced exactly). There are more, and I build a new one whenever a user or a client
        needs it.
      </motion.p>

      {/* Section CTA */}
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
          Let&apos;s collaborate <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-sm text-muted-foreground text-center">
          A task that eats your week is usually one skill away from disappearing.
        </p>
      </motion.div>
    </section>
  );
};

export default SkillsLabSection;

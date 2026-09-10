import { motion } from "framer-motion";
import {
  ArrowRight,
  Database,
  GraduationCap,
  Plug,
  Send,
  Timer,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";

type Step = {
  icon: LucideIcon;
  label: string;
  detail: string;
};

const pipeline: Step[] = [
  { icon: Timer, label: "Trigger", detail: "A schedule, a form, an API call" },
  { icon: Database, label: "Collect", detail: "Profiles, offers, documents, spreadsheets" },
  { icon: Zap, label: "Process", detail: "Filter, match, enrich, format" },
  { icon: Send, label: "Deliver", detail: "Publish, export, notify the team" },
];

type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const benefits: Benefit[] = [
  {
    icon: Workflow,
    title: "The repetitive part disappears",
    description:
      "The workflow runs on its own, on schedule or on event. Your team stops copying, pasting and re-typing, and only handles the decisions that need a human.",
  },
  {
    icon: Plug,
    title: "It plugs into what you already use",
    description:
      "REST APIs, spreadsheets, databases, internal tools. The automation fits around the process you already have instead of asking everyone to change how they work.",
  },
  {
    icon: GraduationCap,
    title: "Your team can keep it alive",
    description:
      "I train teams on n8n — nodes, credentials, error handling, API calls — so the workflows keep running and evolving once I am no longer the one maintaining them.",
  },
];

export const AutomationSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="automation" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-extrabold uppercase tracking-widest text-primary mb-5 shadow-sm">
          <Workflow className="w-3.5 h-3.5" /> Core strength
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Automation &amp; <span className="text-gradient-primary">n8n</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Every week, a team repeats the same handful of steps. I turn that sequence into a workflow
          that runs by itself — and into a tool the team keeps using afterwards.
        </p>
      </motion.div>

      {/* Pipeline visual */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="glass-panel rounded-[2.5rem] border border-foreground/10 p-8 md:p-12 mb-10 relative overflow-hidden"
      >
        {/* Ambient glow */}
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[32rem] h-40 bg-[#8b5cf6]/15 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-start gap-8 md:gap-0">
          {pipeline.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.label} className="flex md:flex-col md:flex-1 items-start md:items-center gap-5 md:gap-0 relative">
                {/* Connector */}
                {i < pipeline.length - 1 && (
                  <>
                    {/* Desktop: horizontal line */}
                    <span className="hidden md:block absolute top-8 left-1/2 w-full h-[2px] overflow-hidden">
                      <span className="absolute inset-0 bg-gradient-to-r from-primary/40 to-primary/10" />
                      <span className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary shadow-[0_0_8px_rgba(139,92,246,0.9)] animate-[flow-dot_3s_linear_infinite]" />
                    </span>
                    {/* Mobile: vertical line */}
                    <span className="md:hidden absolute left-8 top-16 w-[2px] h-[calc(100%-2rem)] bg-gradient-to-b from-primary/40 to-primary/10" />
                  </>
                )}

                <div className="relative z-10 w-16 h-16 shrink-0 rounded-2xl bg-card border border-primary/25 flex items-center justify-center shadow-md text-primary">
                  <Icon className="w-7 h-7" />
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-[10px] font-extrabold flex items-center justify-center shadow-sm">
                    {i + 1}
                  </span>
                </div>

                <div className="md:mt-5 md:text-center md:px-3">
                  <h3 className="text-base font-extrabold tracking-tight text-foreground">
                    {step.label}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                    {step.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {benefits.map((benefit, i) => {
          const Icon = benefit.icon;
          return (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true, amount: 0.1 }}
            >
              <MagicCard
                className="h-full p-8 rounded-[2rem] border border-border/80 bg-card/80"
                gradientSize={280}
                gradientColor="rgba(139, 92, 246, 0.12)"
                gradientFrom="#8b5cf6"
                gradientTo="#38bdf8"
              >
                <div className="flex flex-col h-full gap-5 group">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3 text-foreground tracking-tight">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          );
        })}
      </div>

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
          Automate a task with me <ArrowRight className="w-4 h-4" />
        </button>
        <p className="text-sm text-muted-foreground text-center">
          Tell me the steps you repeat, I&apos;ll tell you what a workflow can take over.
        </p>
      </motion.div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes flow-dot {
          0% { left: -8px; opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { left: 100%; opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          #automation .animate-\\[flow-dot_3s_linear_infinite\\] { animation: none; opacity: 0; }
        }
      `}} />
    </section>
  );
};

export default AutomationSection;

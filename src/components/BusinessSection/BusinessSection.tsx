import { motion } from "framer-motion";
import { ArrowRight, Github, Globe, Handshake, Package, Rocket, Wrench, type LucideIcon } from "lucide-react";
import { GlowingCard, GlowingCards } from "../lightswind/glowing-cards";
import { BorderBeam } from "../lightswind/border-beam";

const STACKLLM_GITHUB = "https://github.com/StackLLM";

type Offre = {
  title: string;
  icon: LucideIcon;
  glow: string;
  text: string;
};

/** Les formes que peut prendre un produit StackLLM, selon le projet. */
const offres: Offre[] = [
  {
    title: "Custom-built",
    icon: Wrench,
    glow: "#8b5cf6",
    text: "A solution designed around one client's process — for an individual, a freelancer or a company.",
  },
  {
    title: "Ready-to-sell products",
    icon: Package,
    glow: "#38bdf8",
    text: "Software built once for a real need, then offered to everyone who shares it.",
  },
  {
    title: "Open source",
    icon: Github,
    glow: "#d946ef",
    text: "When it makes sense, the code is opened so others can use it and build on it.",
  },
];

type SiteClient = {
  name: string;
  kind: string;
  text: string;
  stack: string[];
};

/** Sites livrés à des clients. Les adresses seront ajoutées quand l'hébergement sera terminé. */
const sitesClients: SiteClient[] = [
  {
    name: "H MODE",
    kind: "Showcase site, online shop and admin",
    text: "A premium clothing reseller in Casablanca. Orders are saved, then confirmed on WhatsApp, with payment on delivery; products, prices, photos and orders are managed from an admin area.",
    stack: ["React", "TypeScript", "Tailwind", "Supabase"],
  },
  {
    name: "Linda Pet Services",
    kind: "Showcase site and content manager",
    text: "A pet shop and grooming salon for dogs and cats. A French showcase site with a catalogue in dirhams, and a built-in admin to edit pages, products, services and articles.",
    stack: ["Next.js", "TypeScript", "SQLite"],
  },
];

export const BusinessSection = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="business" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden rounded-[2.5rem] border border-border/80 bg-card/70 backdrop-blur-md px-6 py-14 md:px-14 md:py-16 shadow-xl"
      >
        <BorderBeam size={220} duration={10} colorFrom="#8b5cf6" colorTo="#38bdf8" beamBorderRadius={40} />
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[34rem] h-[34rem] rounded-full bg-gradient-to-br from-violet-500/15 to-sky-400/10 blur-[90px] pointer-events-none" />

        <div className="relative z-10 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-extrabold uppercase tracking-widest text-primary mb-5 shadow-sm">
            <Rocket className="w-3.5 h-3.5" /> Founder · Part-time · Since 05/2026
          </span>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">
            Stack<span className="text-gradient-primary">LLM</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            StackLLM is the digital services company I founded and run part-time. I design, build and
            deploy SaaS solutions, web applications and AI tools, for businesses and for my own
            products. It is separate from my full-time job — here, the products are mine.
          </p>
        </div>

        <GlowingCards
          className="relative z-10"
          gap="1.5rem"
          padding="2.5rem 0 1rem"
          glowRadius={18}
          borderRadius="1.5rem"
        >
          {offres.map((offre) => {
            const Icon = offre.icon;
            return (
              <GlowingCard
                key={offre.title}
                glowColor={offre.glow}
                className="w-full sm:w-auto sm:self-stretch rounded-3xl border-border/80 bg-card/80 p-7"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 border"
                  style={{ backgroundColor: `${offre.glow}1a`, borderColor: `${offre.glow}40` }}
                >
                  <Icon className="w-6 h-6" style={{ color: offre.glow }} />
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2 tracking-tight">{offre.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{offre.text}</p>
              </GlowingCard>
            );
          })}
        </GlowingCards>

        <div className="relative z-10 mt-12">
          <div className="mb-5 text-center">
            <h3 className="text-xl font-bold tracking-tight text-foreground">Delivered for clients</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Custom-built websites for small businesses. Hosting on Cloudflare is in progress — the
              live addresses will be added here.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sitesClients.map((site) => (
              <div
                key={site.name}
                className="flex flex-col gap-4 rounded-3xl border border-border/80 bg-card/80 p-7"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h4 className="text-lg font-bold tracking-tight text-foreground">{site.name}</h4>
                    <p className="text-xs font-semibold uppercase tracking-widest text-primary mt-1">{site.kind}</p>
                  </div>
                  <span className="shrink-0 w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{site.text}</p>
                <div className="mt-auto flex flex-wrap items-center gap-1.5">
                  {site.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md bg-foreground/5 border border-foreground/10 text-[10px] font-semibold text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-primary">
                  Hosting in progress · live address to come
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative z-10 text-center text-sm text-muted-foreground max-w-3xl mx-auto mt-10">
          The products' repositories are private for now — what is being built is listed just
          below, and each one can be shown in a demo on request.
        </p>

        <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => scrollTo("contact")}
            className="rounded-full px-7 h-12 bg-primary text-primary-foreground font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:-translate-y-1 cursor-pointer"
          >
            <Handshake className="w-4 h-4" /> Work with StackLLM
          </button>
          <button
            onClick={() => scrollTo("coming-soon")}
            className="rounded-full px-7 h-12 glass-panel border border-foreground/15 text-foreground font-semibold flex items-center gap-2 hover:text-primary hover:border-primary/40 transition-all hover:-translate-y-1 cursor-pointer"
          >
            See what's being built <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href={STACKLLM_GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-7 h-12 glass-panel border border-foreground/15 text-foreground font-semibold flex items-center gap-2 hover:text-primary hover:border-primary/40 transition-all hover:-translate-y-1"
          >
            <Github className="w-4 h-4" /> StackLLM on GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default BusinessSection;

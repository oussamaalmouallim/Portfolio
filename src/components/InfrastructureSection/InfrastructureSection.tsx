import { motion } from "framer-motion";
import { Bot, Database, GitBranch, Server, ShieldCheck, Triangle, type LucideIcon } from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";

type Domaine = {
  icon: LucideIcon;
  title: string;
  text: string;
  tags: string[];
  accent: string;
};

/**
 * Ce que je fais tourner, domaine par domaine. Les formulations reprennent ce qui est
 * vrai : ce que je gère dans mon travail, et ce que mes projets utilisent réellement.
 */
const domaines: Domaine[] = [
  {
    icon: Server,
    title: "VPS hosting",
    text: "At work I host applications on rented VPS servers and manage them myself. StackLLM's own products will run on VPS that I rent and operate the same way.",
    tags: ["VPS", "Docker", "Nginx", "Caddy", "Reverse proxy"],
    accent: "from-violet-500 to-purple-600",
  },
  {
    icon: Triangle,
    title: "Platforms (PaaS)",
    text: "I deploy and run applications on managed platforms such as Vercel and Netlify, where the platform handles the servers and I handle the release.",
    tags: ["Vercel", "Netlify"],
    accent: "from-sky-500 to-cyan-500",
  },
  {
    icon: Database,
    title: "Backend-as-a-service & Postgres",
    text: "Projects hosted on Supabase with a Postgres database: accounts, data, file storage and access rules enforced by the database itself.",
    tags: ["Supabase", "PostgreSQL", "Row-level security"],
    accent: "from-emerald-500 to-teal-500",
  },
  {
    icon: Bot,
    title: "LLMs with RAG",
    text: "At work I develop LLM applications with retrieval-augmented generation (RAG), so the model answers from the company's own data and not from memory alone.",
    tags: ["LLM", "RAG", "Embeddings", "pgvector"],
    accent: "from-fuchsia-500 to-pink-500",
  },
  {
    icon: GitBranch,
    title: "DevOps, end to end",
    text: "At work I take our applications from the specification to production: reading the requirements, developing, then DevOps and the delivery pipelines that run the infrastructure.",
    tags: ["CI/CD", "Docker Compose", "Kubernetes", "Pipelines"],
    accent: "from-indigo-500 to-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "Security foundations",
    text: "I have a foundation in cybersecurity: I know the main types of attacks, and how to secure an infrastructure or a codebase against them.",
    tags: ["OWASP Top 10", "HTTPS/TLS", "Infrastructure hardening", "Secure code"],
    accent: "from-amber-500 to-orange-500",
  },
];

export const InfrastructureSection = () => {
  return (
    <section id="infrastructure" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-extrabold uppercase tracking-widest text-primary mb-5 shadow-sm">
          <Server className="w-3.5 h-3.5" /> What I run
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Infrastructure <span className="text-gradient-primary">&amp; Engineering</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          I do not only write the code: I run what it runs on, from the server to the pipeline, and I
          keep it secure.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {domaines.map((domaine, i) => {
          const Icon = domaine.icon;
          return (
            <motion.div
              key={domaine.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: (i % 3) * 0.1, duration: 0.5 }}
              viewport={{ once: true, amount: 0.1 }}
            >
              <MagicCard
                className="h-full p-8 rounded-[2rem] border border-border/80 bg-card/80"
                gradientSize={300}
                gradientColor="rgba(139, 92, 246, 0.12)"
                gradientFrom="#8b5cf6"
                gradientTo="#38bdf8"
              >
                <div className="relative flex flex-col h-full gap-5 group">
                  <div
                    className={`absolute -right-8 -top-8 w-32 h-32 rounded-full blur-[55px] opacity-25 bg-gradient-to-br ${domaine.accent} pointer-events-none transition-opacity duration-500 group-hover:opacity-45`}
                  />
                  <div className="relative z-10 w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-sm group-hover:scale-110 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-xl font-bold mb-3 text-foreground tracking-tight leading-snug">
                      {domaine.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-base">{domaine.text}</p>
                  </div>
                  <div className="relative z-10 mt-auto flex flex-wrap gap-1.5">
                    {domaine.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-foreground/5 border border-foreground/10 text-[10px] font-semibold text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default InfrastructureSection;

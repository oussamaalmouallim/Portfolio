import { motion, AnimatePresence } from "framer-motion";
import {
  Cloud,
  Cpu,
  Code2,
  Database,
  BrainCircuit,
  Network,
  Workflow,
  Wrench,
  Server,
  Rocket,
  Globe,
  Terminal,
  ShieldCheck,
  Lock,
  HardDrive,
} from "lucide-react";

export default function ProfessionalProfile() {
  const technicalSkills = [
    {
      name: "Automation & Workflows",
      icon: Workflow,
      color: "text-teal-400",
      items: ["n8n", "REST API", "Fetch API", "Webhooks", "Cron jobs", "CLI scripts", "Bash"],
    },
    {
      name: "Frontend",
      icon: Code2,
      color: "text-cyan-400",
      items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "Vite", "Vitest", "Testing Library"],
    },
    {
      name: "Backend",
      icon: Server,
      color: "text-indigo-400",
      items: ["Node.js", "Express.js", "Fastify", "Python", "FastAPI", "Flask", "REST API"],
    },
    {
      name: "AI & LLM Tooling",
      icon: BrainCircuit,
      color: "text-fuchsia-400",
      items: [
        "Claude Code",
        "Ollama",
        "LLM APIs",
        "RAG",
        "Embeddings",
        "Vector search (pgvector)",
        "Prompt Engineering",
        "Agent Skills",
      ],
    },
    {
      name: "Data Science & Documents",
      icon: Terminal,
      color: "text-blue-400",
      items: [
        "pandas",
        "NumPy",
        "scikit-learn",
        "MediaPipe",
        "OpenPyXL",
        "pdfplumber",
        "PyMuPDF",
      ],
    },
    {
      name: "Cloud & DevOps",
      icon: Cloud,
      color: "text-purple-400",
      items: [
        "AWS",
        "GCP",
        "Linux",
        "Docker",
        "Docker Compose",
        "Kubernetes",
        "CI/CD pipelines",
        "GitHub Actions",
        "GitLab CI",
        "Multi-stage builds",
        "Monitoring & health checks",
      ],
    },
    {
      name: "Hosting & Platforms",
      icon: HardDrive,
      color: "text-sky-400",
      items: ["VPS", "Vercel", "Netlify", "Cloudflare Pages", "Supabase", "Neon", "Nginx", "Caddy"],
    },
    {
      name: "Security",
      icon: Lock,
      color: "text-rose-400",
      items: [
        "OWASP Top 10",
        "Authentication (JWT, sessions)",
        "HTTPS/TLS",
        "CORS",
        "Secrets management",
        "Injection prevention",
      ],
    },
    {
      name: "Databases",
      icon: Database,
      color: "text-amber-400",
      items: ["PostgreSQL", "pgvector", "SQLite", "MongoDB", "Firebase", "MySQL", "Supabase", "Neon", "Prisma"],
    },
    {
      name: "Networks & Protocols",
      icon: Network,
      color: "text-emerald-400",
      items: ["TCP/IP", "IPv4/IPv6", "HTTP/S", "SSH", "Reverse proxy", "Ethernet", "MODBUS", "CAN", "RS232/485"],
    },
    {
      name: "Industrial & Embedded",
      icon: Cpu,
      color: "text-orange-400",
      items: ["Siemens S7-1200", "TIA Portal v16", "HMI", "PLC programming"],
    },
  ];

  const maxCount = Math.max(...technicalSkills.map((skill) => skill.items.length));

  const tools = [
    { name: "VS Code", color: "text-sky-400 border-sky-500/30 bg-sky-500/10" },
    { name: "Cursor", color: "text-fuchsia-400 border-fuchsia-500/30 bg-fuchsia-500/10" },
    { name: "Git", color: "text-orange-400 border-orange-500/30 bg-orange-500/10" },
    { name: "GitHub", color: "text-rose-400 border-rose-500/30 bg-rose-500/10" },
    { name: "Firebase CLI", color: "text-amber-400 border-amber-500/30 bg-amber-500/10" },
    { name: "Google Cloud SDK", color: "text-purple-400 border-purple-500/30 bg-purple-500/10" },
    { name: "Git Bash", color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10" },
  ];

  const standards = [
    "System Design",
    "Agile Scrum",
    "V-Model",
    "ISO 26262",
    "ASPICE",
    "AUTOSAR",
  ];

  const languages = [
    { name: "Arabic", level: "Native" },
    { name: "French", level: "Fluent" },
    { name: "English", level: "Fluent" },
  ];

  return (
    <motion.section
      id="skills"
      className="space-y-8"
      initial={{ opacity: 0 }}
      whileInView={{
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.3 },
      }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {/* Intro calée sur les autres sections : gap-3, mb-3, paragraphe text-lg. */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">Technical Skills</h3>
        </div>
        <p className="text-muted-foreground text-lg max-w-2xl">
          The stack I actually work with, grouped by domain: automation first, then the full-stack,
          data, cloud, hosting and security layers around it, down to the industrial systems I
          started with.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Technical Skills by Domain */}
        <div className="glass-panel p-8 rounded-[2rem] border border-foreground/15 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/60">
            <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Server className="w-5 h-5 text-primary" /> Technical Arsenal
            </h4>
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
              By Domain
            </span>
          </div>

          <div className="space-y-6">
            {technicalSkills.map((skill, i) => {
              const Icon = skill.icon;
              return (
                <div key={i} className="space-y-2.5">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-foreground flex items-center gap-2.5">
                      <div className="p-1.5 rounded-lg bg-foreground/5 border border-foreground/10">
                        <Icon className={`w-4 h-4 ${skill.color}`} />
                      </div>
                      {skill.name}
                    </span>
                    <span className="font-mono font-bold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full text-xs border border-primary/20">
                      {skill.items.length} techs
                    </span>
                  </div>
                  <div className="h-2.5 w-full bg-muted/60 rounded-full overflow-hidden border border-border/40 p-[1px]">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-600 via-primary to-sky-400 rounded-full relative shadow-[0_0_12px_rgba(139,92,246,0.5)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(skill.items.length / maxCount) * 100}%` }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full shadow-[0_0_8px_#fff]" />
                    </motion.div>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {skill.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-lg bg-foreground/5 border border-foreground/10 text-[11px] font-medium text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors cursor-default"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tools, Standards & Languages */}
        <div className="glass-panel p-8 rounded-[2rem] border border-foreground/15 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/60">
              <h4 className="text-xl font-bold text-foreground flex items-center gap-2">
                <Wrench className="w-5 h-5 text-primary" /> Tools & Standards
              </h4>
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted/60 px-3 py-1 rounded-full border border-border/50">
                Daily Toolkit
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {tools.map((tool, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    className={`px-4 py-2.5 rounded-2xl border text-sm font-semibold flex items-center gap-2 shadow-sm hover:scale-105 transition-transform cursor-default ${tool.color}`}
                  >
                    <Wrench className="w-4 h-4" />
                    <span>{tool.name}</span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Standards & Project Management */}
            <div className="mt-8 pt-6 border-t border-border/60">
              <h5 className="text-sm font-bold text-foreground flex items-center gap-2 mb-4">
                <ShieldCheck className="w-4 h-4 text-primary" /> Standards & Methods
              </h5>
              <div className="flex flex-wrap gap-2.5">
                {standards.map((standard, i) => (
                  <motion.span
                    key={standard}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: i * 0.06 }}
                    viewport={{ once: true }}
                    className="px-3.5 py-1.5 rounded-xl bg-foreground/5 border border-foreground/10 text-xs font-semibold text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors cursor-default"
                  >
                    {standard}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="mt-8 pt-6 border-t border-border/60">
              <h5 className="text-sm font-bold text-foreground flex items-center gap-2 mb-4">
                <Globe className="w-4 h-4 text-primary" /> Languages
              </h5>
              <div className="grid grid-cols-3 gap-3">
                {languages.map((language, i) => (
                  <motion.div
                    key={language.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-3 rounded-2xl bg-foreground/5 border border-foreground/10 text-center hover:border-primary/40 transition-colors cursor-default"
                  >
                    <span className="block text-sm font-bold text-foreground">{language.name}</span>
                    <span className="block text-[11px] font-semibold text-primary mt-0.5">
                      {language.level}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border/60">
            <div className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 via-purple-500/5 to-transparent border border-primary/20 flex items-start gap-3.5 shadow-sm">
              <div className="p-2 rounded-xl bg-primary/20 text-primary shrink-0 mt-0.5">
                <Rocket className="w-5 h-5" />
              </div>
              <div>
                <strong className="text-foreground font-bold text-sm block mb-0.5">
                  Team Player & Self-Taught
                </strong>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Comfortable in team work, stand-ups and technical reviews, and used to learning new
                  frameworks and tools on my own as projects require them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

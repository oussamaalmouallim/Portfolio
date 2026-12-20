import { motion } from "framer-motion";
import { Award, Cpu, FolderKanban, Layout } from "lucide-react";

const stats = [
  { icon: <Layout className="w-6 h-6" />, label: "Years Experience", value: "2+" },
  { icon: <Cpu className="w-6 h-6" />, label: "Technologies", value: "40+" },
  { icon: <Award className="w-6 h-6" />, label: "Certifications", value: "4" },
  { icon: <FolderKanban className="w-6 h-6" />, label: "Projects Completed", value: "8" },
];

export const AboutSection = () => {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        className="flex flex-col md:flex-row gap-16 items-center"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="flex-1 space-y-8">
          <div className="space-y-5">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Bridging <span className="text-gradient-primary">Full-Stack, DevOps &amp; AI</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m a full-stack and DevOps engineer based in Casablanca, Morocco. I build web and SaaS
              applications, LLM features with RAG, and the Linux and cloud infrastructure that runs them,
              from the specification to a secure service in production.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I hold a specialized Master&apos;s degree in Electronics, Electrotechnics, Automation and
              Industrial Computing from the Faculty of Sciences Aïn Chock, where I graduated with honours
              at every level, from the university diploma up to the Master&apos;s.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Full time at Melko Energie, a legal consulting firm, I build software solutions based on
              French legal data. Part time, I run StackLLM, the digital services company I founded, where
              I design and build SaaS solutions, web applications and AI tools.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I also run what the code runs on: at work I manage VPS hosting and platforms such as Vercel
              and Supabase with Postgres, I develop LLM applications with RAG, and I handle our
              applications from the specification to DevOps and pipelines — with a foundation in
              cybersecurity to keep it all secure.
            </p>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-2 gap-4 w-full">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="glass-panel p-6 rounded-2xl border border-foreground/10 hover:border-primary/50 transition-colors group relative overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#8b5cf6]/10 rounded-full blur-2xl group-hover:bg-[#8b5cf6]/20 transition-colors" />
              <div className="text-primary mb-4 p-3 bg-primary/10 w-max rounded-xl">
                {stat.icon}
              </div>
              <h3 className="text-3xl font-bold text-foreground mb-1">{stat.value}</h3>
              <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};


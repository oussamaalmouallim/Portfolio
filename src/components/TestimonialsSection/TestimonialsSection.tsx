import { motion } from "framer-motion";
import { Award } from "lucide-react";

const TestimonialsSection = () => {
  const highlights = [
    {
      company: "Melko Energie",
      initials: "ME",
      role: "Full-Stack & AI Automation Engineer",
      content:
        "Builds software solutions based on French legal data for a legal consulting firm — React and Next.js interfaces, Node.js and FastAPI back ends, LLM and RAG features, deployed and secured on VPS.",
    },
    {
      company: "TIS Smart Home Maroc",
      initials: "TIS",
      role: "Cloud & IoT Solutions Engineer",
      content:
        "Designed, built and deployed full-stack web platforms on AWS and GCP, combining secure access, workflow management, data tracking and interactive user experiences.",
    },
    {
      company: "Capgemini Engineering",
      initials: "CE",
      role: "Automotive Engineer, Internship",
      content:
        "Contributed to the direct writing and internal verification of STELLANTIS documentation, and developed a real-time driver monitoring system using artificial intelligence.",
    },
  ];

  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-6 py-24">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
          Mission <span className="text-gradient-primary">Highlights</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          What I delivered inside the teams and industrial environments I have worked with.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {highlights.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="glass-panel p-8 rounded-3xl border border-foreground/10 flex flex-col relative overflow-hidden group hover:border-primary/30 transition-colors duration-500"
          >
            {/* Subtle glow orb */}
            <div className="absolute -right-10 -top-10 w-32 h-32 bg-[#8b5cf6]/10 rounded-full blur-[40px] group-hover:bg-[#8b5cf6]/20 transition-colors duration-500 pointer-events-none" />

            {/* Badge placé dans le flux : il ne peut plus recouvrir le texte. */}
            <div className="relative z-10 mb-6 flex justify-end">
              <span className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shadow-sm select-none">
                <Award className="w-5 h-5" />
              </span>
            </div>

            <p className="text-muted-foreground leading-relaxed flex-grow relative z-10 mb-8">
              {item.content}
            </p>

            <div className="flex items-center gap-4 relative z-10 mt-auto">
              <div className="w-12 h-12 rounded-full border border-foreground/10 bg-gradient-to-tr from-purple-600 via-primary to-sky-400 flex items-center justify-center shrink-0 shadow-md">
                <span className="text-white font-extrabold text-xs tracking-tight">{item.initials}</span>
              </div>
              <div>
                <h4 className="text-foreground font-bold text-sm">{item.company}</h4>
                <p className="text-primary text-xs font-medium">{item.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialsSection;

import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Phone } from "lucide-react";
import TechStackSection from "../TechStackSection/TechStackSection";
import { Button } from "../lightswind/button";
import { Badge } from "../lightswind/badge";
import { HangingIdCard } from "../lightswind/HangingIdCard";
import { AuroraTextEffect } from "../lightswind/aurora-text-effect";
import { DotPattern } from "../lightswind/dot-pattern";
import { EMAIL_URL, GITHUB_URL, LINKEDIN_URL, WHATSAPP_URL } from "../../data/contact";

const RESUME_URL = "/CV-Oussama-Al-Mouallim-El-Kanouni.pdf";

const socialLinks = [
  { icon: Github, href: GITHUB_URL, label: "GitHub" },
  { icon: Linkedin, href: LINKEDIN_URL, label: "LinkedIn" },
  { icon: Mail, href: EMAIL_URL, label: "Email" },
  { icon: Phone, href: WHATSAPP_URL, label: "WhatsApp" },
];

export const HeroSection = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="hero" className="relative min-h-[100vh] flex flex-col pt-12 md:pt-16 overflow-hidden bg-background">
      {/* Background Dot Pattern with Radial Vignette Shade */}
      <DotPattern width={16} height={16} cx={1} cy={1} cr={1} glow={false} />

      {/* Main Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full flex-1 flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16 pb-12">

        {/* Left Content */}
        <motion.div
          className="flex-1 flex flex-col items-center md:items-start text-center md:text-left pt-0"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mb-6"
          >
            <Badge variant="outline" size="lg" className="gap-2.5 py-1.5 px-4 glass-panel border-foreground/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-medium text-muted-foreground">Open to new projects</span>
            </Badge>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mb-4 text-center md:text-left"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-2">
              Hi, I&apos;m
            </h1>

            {/* Light Theme: Clean Vibrant Gradient Text */}
            <div className="block dark:hidden">
              <span className="bg-gradient-to-r from-violet-600 via-sky-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent font-extrabold text-[clamp(2.25rem,5.5vw,4.5rem)] leading-none tracking-tight block pb-2 select-none">
                Oussama Al Mouallim
              </span>
            </div>

            {/* Dark Theme: Rich Lightswind Aurora Text Effect */}
            <div className="hidden dark:block">
              <AuroraTextEffect
                text="Oussama Al Mouallim"
                fontSize="clamp(2.25rem, 5.5vw, 4.5rem)"
                className="bg-transparent overflow-visible p-0 justify-start"
                textClassName="bg-gradient-to-r from-cyan-400 via-purple-400 to-sky-300 bg-clip-text text-transparent pb-2 font-extrabold"
              />
            </div>

            <p className="text-xl md:text-2xl font-semibold text-foreground/80 tracking-tight mt-1">
              Full-Stack &amp; DevOps Engineer · AI &amp; LLM
            </p>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed w-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            From the specification to a secure service in production: web and SaaS applications,
            LLM features with RAG, n8n automation, and the Linux, Docker and cloud infrastructure that runs them.
          </motion.p>

          <motion.div
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-10 w-full md:w-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("projects")}
              className="rounded-full px-7 h-12 bg-primary text-primary-foreground font-semibold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] hover:-translate-y-1"
            >
              View Work <ArrowRight className="w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => window.open(RESUME_URL, "_blank", "noopener,noreferrer")}
              className="rounded-full px-7 h-12 glass-panel text-foreground font-semibold flex items-center gap-2 hover:bg-foreground/10 transition-all hover:-translate-y-1 border-foreground/10"
            >
              Resume <Download className="w-4 h-4" />
            </Button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex items-center gap-5 justify-center md:justify-start w-full md:w-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-muted-foreground hover:text-foreground transition-colors hover:-translate-y-1 transform duration-200"
              >
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Content - Portrait Badge Stage */}
        <motion.div
          className="flex-1 w-full max-w-[34rem] relative flex justify-center items-center py-2"
          initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Aurora halo orbiting behind the badge */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <div className="w-[22rem] h-[22rem] md:w-[28rem] md:h-[28rem] rounded-full blur-[80px] opacity-50 dark:opacity-70 bg-[conic-gradient(from_0deg,rgba(139,92,246,0.65),rgba(56,189,248,0.45),rgba(167,139,250,0.6),rgba(34,211,238,0.4),rgba(139,92,246,0.65))] animate-[hero-orbit_22s_linear_infinite]" />
          </div>

          {/* Hanging badge with the full-bleed portrait */}
          <div className="relative z-10">
            <HangingIdCard
              name="Oussama Al Mouallim El Kanouni"
              role="Full-Stack & DevOps Engineer · AI & LLM"
              badgeId="OAMEK-FULLSTACK-DEVOPS"
              accentColor="#8b5cf6"
              ropeLength={70}
              ropeColor="#27272a"
              cardWidth="w-[20rem] sm:w-[22rem] md:w-[25rem]"
            >
              <div className="flex flex-col h-full bg-card w-full">
                {/* Full-bleed Portrait */}
                <div className="relative w-full aspect-square overflow-hidden group bg-neutral-900">
                  <img
                    src="/portrait.png"
                    alt="Oussama Al Mouallim El Kanouni"
                    className="w-full h-full object-cover object-[50%_42%] scale-[1.12] transition-transform duration-[1400ms] ease-out group-hover:scale-[1.18]"
                    loading="eager"
                  />

                  {/* Voile aux couleurs de la marque. Teinte écrite en clair :
                      `primary` vaut noir en thème clair et blanc en sombre, ce
                      qui posait un voile gris sur la photo. */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#8b5cf6]/18 via-transparent to-sky-400/12 pointer-events-none" />
                  {/* Circuit texture */}
                  <div className="absolute inset-0 opacity-[0.10] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:13px_13px] pointer-events-none" />
                  {/* Glass shine sweeping across the photo */}
                  <div className="absolute inset-y-0 w-1/3 -left-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-18deg] animate-[hero-shine_6s_ease-in-out_infinite] pointer-events-none" />

                  {/* Live status pill */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/25 shadow-lg">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                    </span>
                    <span className="text-[9px] font-extrabold uppercase tracking-widest text-white">Active</span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-3.5 flex flex-col items-center text-center bg-card text-card-foreground flex-1">
                  {/* Details 2x2 Grid */}
                  <div className="grid grid-cols-2 gap-2.5 w-full text-left bg-muted/40 p-3 rounded-xl border border-border/50">
                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase tracking-widest font-bold">Specialty</span>
                      <span className="font-bold text-foreground text-xs">Full-Stack, DevOps &amp; AI</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase tracking-widest font-bold">Location</span>
                      <span className="font-bold text-foreground text-xs">Casablanca, Morocco</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase tracking-widest font-bold">Experience</span>
                      <span className="font-bold text-foreground text-xs">2+ Years</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground block text-[9px] uppercase tracking-widest font-bold">Languages</span>
                      <span className="font-bold text-foreground text-xs">AR · FR · EN</span>
                    </div>
                  </div>
                </div>
              </div>
            </HangingIdCard>
          </div>
        </motion.div>

      </div>

      {/* Marquee appended natively to the bottom to span Full Width */}
      <div className="w-full relative z-10 mt-auto">
        <TechStackSection />
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes hero-orbit {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes hero-shine {
          0%, 65%, 100% { transform: translateX(0) skewX(-18deg); }
          35% { transform: translateX(420%) skewX(-18deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[hero-orbit_22s_linear_infinite\\],
          .animate-\\[hero-shine_6s_ease-in-out_infinite\\] { animation: none; }
        }
      `}} />
    </section>
  );
};

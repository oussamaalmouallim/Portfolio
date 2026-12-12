import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header/Header";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { AboutSection } from "./components/AboutSection/AboutSection";
import { ServicesSection } from "./components/ServicesSection/ServicesSection";
import { InfrastructureSection } from "./components/InfrastructureSection/InfrastructureSection";
import { AutomationSection } from "./components/AutomationSection/AutomationSection";
import { SkillsLabSection } from "./components/SkillsLabSection/SkillsLabSection";
import { ProjectsSection } from "./components/ProjectsSection/ProjectsSection";
import { TechChallengesSection } from "./components/TechChallengesSection/TechChallengesSection";
import { BusinessSection } from "./components/BusinessSection/BusinessSection";
import { ComingSoonSection } from "./components/ComingSoonSection/ComingSoonSection";
import { EducationSection } from "./components/EducationSection/EducationSection";
import { CareerTimeline } from "./components/CareerSection/CareerTimeline";
import TestimonialsSection from "./components/TestimonialsSection/TestimonialsSection";
import { ContactSection } from "./components/ContactSection/ContactSection";
import { Footer } from "./components/Footer/Footer";
import ReactLenis from "lenis/react";
import { Home, User, GraduationCap, Briefcase, FolderKanban, Send, MessageSquare, Sparkles, Workflow, Rocket, Layers, Mountain, Store, Server } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import Dock from "./components/lightswind/dock";
import { SmoothCursor } from "./components/lightswind/smooth-cursor";

function App() {
  const [showDock, setShowDock] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const shouldShow = currentScrollY > lastScrollY && currentScrollY > window.innerHeight * 0.5;
      const isTop = currentScrollY < window.innerHeight * 0.5;

      if (shouldShow) {
        setShowDock(true);
      } else if (isTop) {
        setShowDock(false);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const dockItems = [
    { icon: <Home size={20} />, label: "Home", onClick: () => scrollToSection("hero") },
    { icon: <User size={20} />, label: "About", onClick: () => scrollToSection("about") },
    { icon: <Layers size={20} />, label: "Services", onClick: () => scrollToSection("services") },
    { icon: <Server size={20} />, label: "Infrastructure", onClick: () => scrollToSection("infrastructure") },
    { icon: <Workflow size={20} />, label: "Automation", onClick: () => scrollToSection("automation") },
    { icon: <Sparkles size={20} />, label: "Skills", onClick: () => scrollToSection("toolkit") },
    { icon: <FolderKanban size={20} />, label: "Projects", onClick: () => scrollToSection("projects") },
    { icon: <Mountain size={20} />, label: "Challenges", onClick: () => scrollToSection("challenges") },
    { icon: <Store size={20} />, label: "StackLLM", onClick: () => scrollToSection("business") },
    { icon: <Rocket size={20} />, label: "Coming Soon", onClick: () => scrollToSection("coming-soon") },
    { icon: <Briefcase size={20} />, label: "Career", onClick: () => scrollToSection("career") },
    { icon: <GraduationCap size={20} />, label: "Education", onClick: () => scrollToSection("education") },
    { icon: <MessageSquare size={20} />, label: "Highlights", onClick: () => scrollToSection("testimonials") },
    { icon: <Send size={20} />, label: "Contact", onClick: () => scrollToSection("contact") },
  ];

  return (
    // `overflow-x-clip` et non `hidden` : `hidden` force `overflow-y: auto`,
    // ce qui fait de cette div un conteneur de défilement. Les `position: sticky`
    // qu'elle contient s'accrochent alors à elle — et comme c'est la fenêtre qui
    // défile, ils ne s'accrochent jamais. `clip` coupe le débordement horizontal
    // sans créer de conteneur de défilement.
    <div className="bg-transparent min-h-screen relative overflow-x-clip selection:bg-primary/30 selection:text-primary-foreground">
      <SmoothCursor glowEffect showTrail trailLength={4} />
      <ReactLenis root options={{ smoothWheel: true, duration: 1.2 }}>
        <Header />

        <main className="w-full flex flex-col pt-10 border-none">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <InfrastructureSection />
          <AutomationSection />
          <SkillsLabSection />
          <ProjectsSection />
          <TechChallengesSection />
          <BusinessSection />
          <ComingSoonSection />
          <CareerTimeline />
          <EducationSection />
          <TestimonialsSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Dock */}
        <AnimatePresence>
          {showDock && (
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="fixed bottom-2 left-0 right-0 z-[999] hidden md:block"
            >
              <Dock
                items={dockItems}
                panelHeight={56}
                baseItemSize={44}
                magnification={66}
                distance={180}
                multiBorder
              />
            </motion.div>
          )}
        </AnimatePresence>
      </ReactLenis>
    </div>
  );
}

export default App;


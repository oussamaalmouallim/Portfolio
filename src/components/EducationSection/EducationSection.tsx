import SkillCategory from "./SkillCategory";
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  Award,
  CheckCircle2,
  Calendar,
  Building2,
  Sparkles,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { MagicCard } from "../lightswind/magic-card";

type EducationEntry = {
  degree: string;
  school: string;
  year: string;
  badge: string;
  badgeIcon: LucideIcon;
  badgeColor: string;
  icon: LucideIcon;
  details?: string[];
  wide?: boolean;
};

// Carte partagée par le cursus et l'auto-formation : même UI dans les deux blocs.
const CarteFormation = ({ edu, delai = 0 }: { edu: EducationEntry; delai?: number }) => {
  const DegreeIcon = edu.icon;
  const BadgeIcon = edu.badgeIcon;

  return (
    <motion.div
      className={edu.wide ? "md:col-span-2" : undefined}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: delai, duration: 0.5 }}
      viewport={{ once: true }}
    >
      <MagicCard
        className="h-full p-8 rounded-[2.25rem] border border-border/80 bg-card/80 shadow-xl"
        gradientSize={300}
        gradientColor="rgba(139, 92, 246, 0.12)"
        gradientFrom="#8b5cf6"
        gradientTo="#38bdf8"
      >
        <div className="flex flex-col h-full justify-between gap-6">
          <div>
            {/* Header with Icon and Distinction Badge */}
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shadow-sm">
                <DegreeIcon className="w-7 h-7 text-primary" />
              </div>
              <span className={`px-3.5 py-1.5 rounded-full border text-xs font-extrabold flex items-center gap-1.5 shadow-sm ${edu.badgeColor}`}>
                <BadgeIcon className="w-3.5 h-3.5" />
                {edu.badge}
              </span>
            </div>

            {/* Degree Title & Institution Meta */}
            <h3 className="text-2xl font-extrabold text-foreground tracking-tight mb-2">
              {edu.degree}
            </h3>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-muted-foreground mb-6 pb-4 border-b border-border/60">
              <span className="flex items-center gap-1.5 text-foreground font-bold">
                <Building2 className="w-3.5 h-3.5 text-primary" /> {edu.school}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5 font-mono text-primary font-bold">
                <Calendar className="w-3.5 h-3.5" /> {edu.year}
              </span>
            </div>

            {/* Key Highlights List */}
            {edu.details && (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3.5">
                {edu.details.map((detail, j) => (
                  <li key={j} className="text-sm text-muted-foreground flex items-start gap-3 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground/90 font-medium">{detail}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </MagicCard>
    </motion.div>
  );
};

export const EducationSection = () => {
  const education: EducationEntry[] = [
    {
      degree: "Specialized Master's Degree in EEAII",
      school: "Faculty of Sciences Aïn Chock",
      year: "09/2022 – 07/2024",
      badge: "With Honours",
      badgeIcon: Award,
      badgeColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
      icon: GraduationCap,
    },
    {
      degree: "Professional Bachelor's Degree in EEAII",
      school: "Faculty of Sciences Aïn Chock",
      year: "09/2021 – 06/2022",
      badge: "With Honours",
      badgeIcon: Award,
      badgeColor: "text-primary bg-primary/10 border-primary/30",
      icon: BookOpen,
    },
    {
      degree: "Professional University Diploma in Electronics, Electrotechnics, Automation & Industrial Computing",
      school: "Faculty of Sciences Aïn Chock",
      year: "09/2019 – 06/2021",
      badge: "With Honours",
      badgeIcon: Award,
      badgeColor: "text-sky-400 bg-sky-500/10 border-sky-500/30",
      icon: BookOpen,
    },
    {
      degree: "Baccalaureate in Physical Sciences",
      school: "Lycée Khettabi",
      year: "09/2018 – 06/2019",
      badge: "With Honours",
      badgeIcon: Award,
      badgeColor: "text-amber-400 bg-amber-500/10 border-amber-500/30",
      icon: ScrollText,
    },
  ];

  // Sous-section : formations suivies en dehors du cursus universitaire.
  const autoFormation: EducationEntry = {
    degree: "Certifications",
    school: "Continuous learning",
    year: "Cloud, Data & Project Management",
    badge: "5 Certificates",
    badgeIcon: Sparkles,
    badgeColor: "text-violet-400 bg-violet-500/10 border-violet-500/30",
    icon: Sparkles,
    wide: true,
    details: [
      "AWS Certified Cloud Practitioner",
      "Cloud Computing training — Microsoft Learn",
      "Python for Data Science, AI & Development",
      "Machine Learning with Python — IBM",
      "Agile Project Management",
    ],
  };

  return (
    <section id="education" className="max-w-7xl mx-auto px-6 py-24 space-y-20">

      {/* Education Header & Cards */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shadow-md">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Academic <span className="text-gradient-primary">Background</span>
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl">
            A full engineering track in electronics, automation and industrial computing, graduated with
            honours at every level and extended by cloud and data certifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, i) => (
            <CarteFormation key={i} edu={edu} delai={i * 0.12} />
          ))}
        </div>

        {/* Sous-section : auto-formation */}
        <div className="mt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight">Self-Learning</h3>
            </div>
            <p className="text-muted-foreground text-lg max-w-2xl">
              What I learned on my own, outside the university track, to move from electronics and
              automation towards cloud, data and AI automation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <CarteFormation edu={autoFormation} />
          </div>
        </div>
      </div>

      {/* Expertise & Skills Component */}
      <div>
        <SkillCategory />
      </div>

    </section>
  );
};

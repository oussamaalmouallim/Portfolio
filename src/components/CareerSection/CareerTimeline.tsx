import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { BrainCircuit, Car, Cloud, Cpu, Rocket, Wrench } from "lucide-react";
import type { ReactNode } from "react";

type Poste = {
  year: string;
  title: string;
  subtitle: string;
  taches: string[];
  // Uniquement les technologies déjà citées dans les tâches du poste.
  technos?: string[];
  icon: ReactNode;
};

const postes: Poste[] = [
  {
    year: "05/2026 – Present",
    title: "Founder & Software Engineer",
    subtitle: "StackLLM · Digital services · Part-time",
    taches: [
      "Digital services company that I founded and run part-time.",
      "Design, development and deployment of SaaS solutions, web applications and AI tools, for businesses and for my own products.",
      "Client websites: H MODE and Linda Pet Services, delivered, hosting in progress.",
      "Own products: LucidNews, ShopSnap and PaperclipIT operational, not hosted yet; MySalary, Job-Get and TeachMe in development; StackLLM Skills available.",
    ],
    icon: <Rocket className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "03/2026 – Present",
    title: "Full-Stack & AI Automation Engineer",
    subtitle: "Melko Energie · Legal consulting · Full-time — Casablanca",
    taches: [
      "Legal consulting firm: I build software solutions based on French legal data.",
      "Full-Stack: React, Next.js and TypeScript on the front end; Node.js and FastAPI on the back end.",
      "AI: LLM and retrieval-augmented generation (RAG) features, embeddings and vector search.",
      "DevOps: VPS deployments, containers, reverse proxy with HTTPS, CI/CD.",
      "Security: Authentication, CORS, secret management, OWASP Top 10.",
      "Automation: PDF and Excel pipelines, n8n workflows connected to APIs.",
      "Team: AI-assisted development, stand-ups and technical reviews.",
    ],
    technos: ["React", "Next.js", "TypeScript", "Node.js", "FastAPI", "LLM", "RAG", "CI/CD", "n8n"],
    icon: <BrainCircuit className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "01/2025 – 01/2026",
    title: "Cloud & IoT Solutions Engineer",
    subtitle: "TIS Smart Home Maroc · Full-time — Casablanca",
    taches: [
      "Full-stack management applications deployed on AWS and GCP: intervention reports, staff time tracking, interactive training platform with secured access.",
      "IoT programming and configuration (TIS, Akuvox).",
      "Customer technical support and cloud-based intervention management.",
    ],
    technos: ["AWS", "GCP", "TIS", "Akuvox"],
    icon: <Cloud className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "02/2024 – 07/2024",
    title: "Automotive Engineer — Final-Year Internship",
    subtitle: "Capgemini Engineering — Casablanca",
    taches: [
      "Writing and verification of Stellantis technical documentation.",
      "Real-time AI driver-monitoring system.",
      "Work within ISO 26262, ASPICE and AUTOSAR frameworks.",
    ],
    technos: ["ISO 26262", "ASPICE", "AUTOSAR"],
    icon: <Car className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "02/2022 – 06/2022",
    title: "Automation Technician — Final-Year Internship",
    subtitle: "STMicroelectronics — Casablanca",
    taches: [
      "Automation and supervision of a vacuum pumping system.",
      "PLC and HMI programming on Siemens S7-1200 (TIA Portal V16).",
    ],
    technos: ["Siemens S7-1200", "TIA Portal V16", "HMI"],
    icon: <Cpu className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "08/2021 – 09/2021",
    title: "Internship",
    subtitle: "Azur Ascenseurs — Casablanca",
    taches: [
      "Assembly of components on elevator control boards.",
    ],
    icon: <Wrench className="h-4 w-4 mr-2 text-primary" />,
  },
];

// Une tâche par ligne, marquée par un tiret, puis les technologies du poste.
const ListeTaches = ({ taches, technos }: { taches: string[]; technos?: string[] }) => (
  <div className="flex flex-col gap-5">
    <ul className="space-y-2">
      {taches.map((tache, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span aria-hidden className="shrink-0 text-primary/70 font-semibold leading-relaxed">
            –
          </span>
          <span className="leading-relaxed">{tache}</span>
        </li>
      ))}
    </ul>

    {technos && technos.length > 0 && (
      <div className="flex flex-wrap gap-2">
        {technos.map((techno) => (
          <span
            key={techno}
            className="px-2.5 py-1 rounded-full bg-foreground/5 border border-foreground/10 text-[10px] font-bold uppercase tracking-wider text-muted-foreground"
          >
            {techno}
          </span>
        ))}
      </div>
    )}
  </div>
);

export const CareerTimeline = () => {
  const careerEvents = postes.map(({ taches, technos, ...poste }) => ({
    ...poste,
    description: <ListeTaches taches={taches} technos={technos} />,
  }));

  return (
    <div id="career">
      <ScrollTimeline
        events={careerEvents}
        title="Professional Experience"
        subtitle="From industrial automation and electronics to full-stack, DevOps and AI engineering"
        animationOrder="staggered"
        cardAlignment="alternating"
        cardVariant="elevated"
        parallaxIntensity={0.15}
        revealAnimation="fade"
        progressIndicator={true}
        lineColor="bg-primary/20"
        activeColor="bg-primary"
        progressLineWidth={3}
        progressLineCap="round"
      />
    </div>
  );
};

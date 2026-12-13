import { ScrollTimeline } from "../lightswind/scroll-timeline";
import { BrainCircuit, Car, Cloud, Cpu, Wrench } from "lucide-react";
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
    year: "03/2025 – Present",
    title: "Full-Stack & AI Automation Engineer",
    subtitle: "Melko Energie — Casablanca",
    taches: [
      "Full-stack development of a web app automating calculation (React, Node.js, Python).",
      "Engineering of PDF and Excel processing pipelines (pandas, OpenPyXL, pdfplumber).",
      "Weekly development of automation micro-pipelines (n8n, REST APIs).",
      "Integration of AI models: Claude Code & Ollama.",
      "Development of LLM applications with retrieval-augmented generation (RAG): embeddings and vector search on PostgreSQL (pgvector).",
      "End-to-end ownership of our apps: from reading the specification to development (REST APIs with FastAPI and Fastify), DevOps and CI/CD pipelines.",
      "Hosting and operation: VPS servers managed in-house, Docker containers behind Nginx and Caddy reverse proxies (HTTPS), Vercel (PaaS), Supabase with PostgreSQL (BaaS).",
      "Security of the infrastructure and the code, built on a foundation in cybersecurity (OWASP Top 10): authentication, sessions, CORS, secrets management.",
      "Team stand-ups and technical reviews.",
    ],
    technos: ["React", "Node.js", "Python", "FastAPI", "n8n", "Claude AI", "RAG", "pgvector", "Docker", "Nginx", "Vercel", "Supabase", "PostgreSQL"],
    icon: <BrainCircuit className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "01/2025 – 01/2026",
    title: "Cloud & IoT Solutions Engineer",
    subtitle: "TIS Smart Home Maroc — Casablanca",
    taches: [
      "Full-stack development and cloud deployment of management applications (AWS, GCP).",
      "Intervention reporting system and personnel time tracking.",
      "Interactive training platform with secure access.",
      "Programming and configuration of TIS and Akuvox platforms.",
      "Client technical support and cloud-based intervention management.",
    ],
    technos: ["AWS", "GCP", "TIS", "Akuvox"],
    icon: <Cloud className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "02/2024 – 07/2024",
    title: "Automotive Engineer — Final-Year Internship",
    subtitle: "Capgemini Engineering — Casablanca",
    taches: [
      "Direct writing of STELLANTIS documentation.",
      "Internal verification of the provided documents.",
      "Real-time driver monitoring system built with AI.",
    ],
    technos: ["Python", "MediaPipe", "AI"],
    icon: <Car className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "02/2022 – 07/2022",
    title: "Specialized Technician — Final-Year Internship",
    subtitle: "STMicroelectronics — Casablanca",
    taches: [
      "Automation and supervision of a vacuum pumping system.",
      "Siemens S7-1200 PLC and HMI programming (TIA Portal v16).",
    ],
    technos: ["Siemens S7-1200", "TIA Portal v16", "HMI"],
    icon: <Cpu className="h-4 w-4 mr-2 text-primary" />,
  },
  {
    year: "08/2021 – 09/2021",
    title: "Engineering Internship",
    subtitle: "Azur Ascenseurs — Casablanca",
    taches: [
      "Assembly of semiconductor components on elevator control boards.",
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
        subtitle="From industrial automation and electronics to full-stack, cloud and AI automation engineering"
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

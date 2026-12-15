import { useState, useRef, type KeyboardEvent, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface Project {
  num: string;
  title: string;
  tag: string;
  desc: string;
  tech: string[];
  primaryStack: string[];
  architecture: string;
  features: string[];
  metrics: string[];
  contribution: string;
  limitations: string;
  link?: string;
}

interface ProjectRowItemProps {
  key?: string;
  project: Project;
  idx: number;
  isActive: boolean;
  isAnyActive: boolean;
  onActivate: () => void;
}

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="p-4 rounded-lg bg-black/[0.025] dark:bg-white/[0.03] border border-black/5 dark:border-white/5">
      <div className="font-mono text-[11px] text-[#FF5A1F] uppercase tracking-wider mb-2">
        {title}
      </div>
      <ul className="space-y-1.5 text-xs text-[#555555] dark:text-[#AAAAAA] leading-relaxed">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-[#FF5A1F]">•</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectRowItem({
  project,
  idx,
  isActive,
  isAnyActive,
  onActivate,
}: ProjectRowItemProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 380, damping: 28 });
  const springY = useSpring(y, { stiffness: 380, damping: 28 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    x.set(relX * 3.5);
    y.set(relY * 2.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onActivate();
    }
  };

  const isDimmed = isAnyActive && !isActive;

  return (
    <motion.div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={onActivate}
      onClick={onActivate}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      aria-label={`${project.title} project details`}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      style={{
        x: prefersReducedMotion ? 0 : springX,
        y: prefersReducedMotion ? 0 : springY,
        opacity: isDimmed ? 0.65 : 1,
        transition: "opacity 0.4s ease",
      }}
      className={cn(
        "project-card-row group relative block py-7 px-4 sm:px-6 rounded-2xl cursor-pointer transition-colors duration-400 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF5A1F]",
        isActive
          ? "bg-black/[0.035] dark:bg-white/[0.045] shadow-xs"
          : "hover:bg-black/[0.015] dark:hover:bg-white/[0.02]"
      )}
    >
      <div className="flex items-center justify-between gap-4 mb-2">
        <span className="font-mono text-xs text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider font-medium">
          {project.tag}
        </span>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className={cn(
              "flex items-center gap-1 text-xs font-mono tracking-wider transition-all duration-300",
              isActive
                ? "text-[#FF5A1F] font-semibold translate-x-0.5 -translate-y-0.5"
                : "text-[#121212] dark:text-[#F4F4F2] opacity-60 group-hover:opacity-100 group-hover:text-[#FF5A1F]"
            )}
          >
            <span>VIEW PROJECT</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        )}
      </div>

      <div className="flex items-baseline gap-3 my-2">
        <span
          className={cn(
            "font-display text-2xl sm:text-3xl transition-colors duration-300",
            isActive
              ? "text-[#FF5A1F]"
              : "text-black/30 dark:text-white/30 group-hover:text-[#FF5A1F]"
          )}
        >
          {project.num}.
        </span>
        <h3
          className={cn(
            "font-display text-3xl sm:text-5xl tracking-wide uppercase transition-colors duration-300",
            isActive
              ? "text-[#FF5A1F] dark:text-[#FF5A1F]"
              : "text-[#121212] dark:text-[#F4F4F2] group-hover:text-[#FF5A1F]"
          )}
        >
          {project.title}
        </h3>
      </div>

      <p className="text-sm sm:text-base text-[#444444] dark:text-[#B0B0B0] max-w-3xl leading-relaxed mb-4">
        {project.desc}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tech.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[11px] px-2.5 py-1 rounded bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#333] dark:text-[#D4D4D4] shadow-2xs"
          >
            {tech}
          </span>
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{ height: isActive ? "auto" : 0, opacity: isActive ? 1 : 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.15 : 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.96 }}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 8,
            scale: isActive ? 1 : 0.96,
          }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="pt-6 pb-2"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-xl bg-white/90 dark:bg-[#141414] border border-black/10 dark:border-white/10 shadow-sm">
            <div className="md:col-span-2">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#FF5A1F] font-bold">
                  PROJECT SCOPE
                </span>
                <span className="font-mono text-xs text-[#121212] dark:text-[#F4F4F2] font-semibold sm:ml-auto">
                  {project.architecture}
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#666666] dark:text-[#A0A0A0] mb-2 uppercase tracking-wider">
                PRIMARY TECH STACK
              </div>
              <div className="flex flex-wrap gap-1.5">
                {project.primaryStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2.5 py-1 rounded bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#121212] dark:text-[#F4F4F2] font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <DetailList title="KEY FEATURES" items={project.features} />
            <DetailList title="KEY METRICS" items={project.metrics} />

            <div className="p-4 rounded-lg bg-black/[0.025] dark:bg-white/[0.03] border border-black/5 dark:border-white/5">
              <div className="font-mono text-[11px] text-[#777777] dark:text-[#999999] uppercase tracking-wider mb-2">
                CONTRIBUTION
              </div>
              <p className="text-xs text-[#555555] dark:text-[#AAAAAA] leading-relaxed">
                {project.contribution}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-[#FF5A1F]/5 border border-[#FF5A1F]/20">
              <div className="font-mono text-[11px] text-[#FF5A1F] uppercase tracking-wider mb-2">
                LIMITATIONS
              </div>
              <p className="text-xs text-[#555555] dark:text-[#AAAAAA] leading-relaxed">
                {project.limitations}
              </p>
            </div>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="md:col-span-2 inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-md bg-[#121212] dark:bg-[#F4F4F2] text-white dark:text-[#121212] font-display tracking-wider text-sm hover:bg-[#FF5A1F] dark:hover:bg-[#FF5A1F] dark:hover:text-white transition-colors duration-200"
              >
                <span>OPEN REPOSITORY</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <p className="md:col-span-2 text-center font-mono text-[11px] uppercase tracking-wider text-[#777777] dark:text-[#999999]">
                Repository link not publicly verified
              </p>
            )}
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const projects: Project[] = [
    {
      num: "01",
      title: "PERSONAL AI AGENT",
      tag: "AI AUTOMATION • JOB APPLICATIONS",
      desc: "An intelligent automation platform combining evidence-linked LLM summarization, deterministic job matching, and approval-gated job application workflows through Telegram.",
      tech: ["Python", "FastAPI", "Gemini API", "OpenRouter", "Supabase"],
      primaryStack: ["PostgreSQL", "Telegram Bot API", "Pytest", "2 LLM Providers"],
      architecture: "Guarded AI Automation Platform",
      features: [
        "Gemini and OpenRouter provider integrations",
        "Evidence-linked summaries and structured output validation",
        "Deterministic matching, discovery, and eligibility scoring",
        "Private PDF resume management with approval-gated Telegram workflows",
        "Guarded Greenhouse and Lever workflows with idempotency and duplicate prevention",
      ],
      metrics: ["1,073 passing automated tests", "15 database tables", "2 LLM provider integrations"],
      contribution: "Project design, feature planning, and development direction.",
      limitations: "No production deployment, real-world automated submissions, or LLM-based job matching is claimed.",
    },
    {
      num: "02",
      title: "RETINAL AI",
      tag: "COMPUTER VISION • RETINAL RISK",
      desc: "A computer vision project exploring transfer learning for retinal fundus image classification using MobileNetV2 and a web-based inference interface.",
      tech: ["Python", "TensorFlow", "Keras", "MobileNetV2", "OpenCV"],
      primaryStack: ["Flask", "Firebase", "scikit-learn", "224×224 Inputs", "80:20 Split"],
      architecture: "Retinal Risk Classification Interface",
      features: [
        "Four-class image classification with MobileNetV2 transfer learning",
        "Image preprocessing and augmentation",
        "50% dropout regularization",
        "Flask inference interface with Firebase integration",
      ],
      metrics: [
        "2.42M model parameters and 2,750 retinal images",
        "71.64% reconstructed validation accuracy; 0.572 Macro F1",
        "550-image reconstructed validation subset",
        "11.38 MB model; 176.05 ms median and 215.97 ms P95 local CPU latency",
      ],
      contribution: "Model workflow design, preprocessing, evaluation, and web inference integration.",
      limitations: "Metrics use a reconstructed validation subset, not an independent test dataset. This is not clinically validated and is not presented as a medical diagnostic system.",
      link: "https://github.com/Kishoregadi44/Retinal-AI",
    },
    {
      num: "03",
      title: "GRIDPULSE",
      tag: "F1 RACE INTELLIGENCE • PREDICTIVE ANALYTICS",
      desc: "A Formula 1 analytics platform combining historical racing datasets, statistical race forecasting, telemetry visualization, and interactive race intelligence.",
      tech: ["Python", "SQLite", "React", "TypeScript", "Recharts"],
      primaryStack: ["TanStack Start", "Python ETL", "SQLite", "MapLibre GL", "15 Tables"],
      architecture: "Race Intelligence Data Platform",
      features: [
        "Historical race analytics and statistical winner, podium, finishing-position, and championship forecasts",
        "Telemetry comparisons and race replay",
        "Team radio and pit-stop analytics",
        "Interactive circuit visualization with a Python ETL pipeline",
      ],
      metrics: [
        "77 seasons and over 1.02M database records",
        "875,093 lap-time records across 15 database tables",
        "1,149 races and 27,238 results across 23 forecast rounds",
        "Approximately 79,800 rows/sec local ETL benchmark; 19 passing backend tests",
      ],
      contribution: "Platform design, data pipeline direction, analytics requirements, and feature planning.",
      limitations: "The engine is statistical, not a trained ML model. No verified live streaming, independent prediction accuracy, or production deployment is claimed.",
    },
    {
      num: "04",
      title: "MEDITWIN",
      tag: "3D SIMULATION • DIGITAL TWIN",
      desc: "An interactive 3D ambulance digital twin designed to simulate emergency patient monitoring, medical equipment interactions, and ambulance workflows.",
      tech: ["JavaScript", "Three.js", "WebGL", "Vite", "Blender"],
      primaryStack: ["Three.js", "WebGL", "HTML5", "CSS3", "Blender"],
      architecture: "Interactive 3D Simulation System",
      features: [
        "Interactive ambulance environment and virtual medical equipment",
        "Synthetic patient monitoring and emergency simulation workflows",
        "Synchronized monitoring displays and physiological waveform visualization",
        "Static batching and redundant-update elimination",
      ],
      metrics: [
        "26 model assets and 8 virtual patient scenarios",
        "15-stage simulation workflow",
        "7 synthetic vital-sign categories and 3 physiological waveforms",
        "137.8% higher median FPS and 89.9% lower median frame time in project benchmarks",
      ],
      contribution: "Original concept, simulation/interface design, technology selection, asset sourcing, feature planning, and development direction; not every component is claimed as independently implemented.",
      limitations: "This is a synthetic educational simulation, not a clinically validated medical device or real patient-monitoring system.",
      link: "https://github.com/Kishoregadi44/MEDITWIN",
    },
  ];

  return (
    <section id="projects" className="py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-8 mb-8 border-b border-[rgba(18,18,18,0.16)] dark:border-white/10 gap-6">
          <div>
            <span className="inline-block font-mono text-[11px] tracking-wider uppercase px-2.5 py-1 rounded border border-[rgba(18,18,18,0.2)] dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#121212] dark:text-[#F4F4F2] mb-3">
              STUDENT WORK
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-[#121212] dark:text-[#F4F4F2]">
              FEATURED PROJECTS
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#666666] dark:text-[#A0A0A0] leading-relaxed">
            AI automation, medical computer vision, predictive race analytics, and interactive simulation systems with clearly scoped evidence and limitations.
          </p>
        </div>

        <div
          onMouseLeave={() => setActiveIndex(null)}
          className="divide-y divide-[rgba(18,18,18,0.14)] dark:divide-white/10"
        >
          {projects.map((project, idx) => (
            <ProjectRowItem
              key={project.title}
              project={project}
              idx={idx}
              isActive={activeIndex === idx}
              isAnyActive={activeIndex !== null}
              onActivate={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

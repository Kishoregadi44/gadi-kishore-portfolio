import { useState, useRef, type MouseEvent } from "react";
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
  link: string;
  isLive?: boolean;
}

interface ProjectRowItemProps {
  key?: string;
  project: Project;
  idx: number;
  isActive: boolean;
  isAnyActive: boolean;
  onActivate: () => void;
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

  // Subtle magnetic proximity response (2-4px)
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 380, damping: 28 });
  const springY = useSpring(y, { stiffness: 380, damping: 28 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = rowRef.current?.getBoundingClientRect();
    if (!rect) return;
    // Calculate normalized offset from center of row (-1 to 1)
    const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    // Move approximately 2-4px towards cursor
    x.set(relX * 3.5);
    y.set(relY * 2.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isDimmed = isAnyActive && !isActive;

  return (
    <motion.div
      ref={rowRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={onActivate}
      onClick={onActivate}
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
        "project-card-row group relative block py-7 px-4 sm:px-6 rounded-2xl cursor-pointer transition-colors duration-400 no-underline",
        isActive
          ? "bg-black/[0.035] dark:bg-white/[0.045] shadow-xs"
          : "hover:bg-black/[0.015] dark:hover:bg-white/[0.02]"
      )}
    >
      {/* Top Meta Line */}
      <div className="flex items-center justify-between gap-4 mb-2">
        <div className="flex items-center gap-2">
          {project.isLive && (
            <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase font-bold tracking-wider text-[#16A34A] bg-[#16A34A]/10 border border-[#16A34A]/30 px-2 py-0.5 rounded">
              <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] animate-pulse" />
              LIVE
            </span>
          )}
          <span className="font-mono text-xs text-[#6B7280] dark:text-[#9CA3AF] uppercase tracking-wider font-medium">
            {project.tag}
          </span>
        </div>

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
      </div>

      {/* Main Title and Number */}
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

      {/* Project Description */}
      <p className="text-sm sm:text-base text-[#444444] dark:text-[#B0B0B0] max-w-3xl leading-relaxed mb-4">
        {project.desc}
      </p>

      {/* Tech Pills */}
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2.5 py-1 rounded bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#333] dark:text-[#D4D4D4] shadow-2xs"
          >
            {t}
          </span>
        ))}
      </div>

      {/* Smoothly Expanding Active Architecture & Stack Panel */}
      <motion.div
        initial={false}
        animate={{
          height: isActive ? "auto" : 0,
          opacity: isActive ? 1 : 0,
        }}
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
          <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.9fr] gap-4 p-5 rounded-xl bg-white/90 dark:bg-[#141414] border border-black/10 dark:border-white/10 shadow-sm">
            {/* System Architecture & Primary Stack */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-[#FF5A1F]" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#FF5A1F] font-bold">
                  SYSTEM ARCHITECTURE
                </span>
                <span className="font-mono text-xs text-[#121212] dark:text-[#F4F4F2] font-semibold ml-auto">
                  {project.architecture}
                </span>
              </div>
              <div className="text-[11px] font-mono text-[#666666] dark:text-[#A0A0A0] mb-2 uppercase tracking-wider">
                PRIMARY TECH STACK
              </div>
              <div className="flex flex-wrap gap-1.5 mb-2">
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

            {/* Deployment & Fast Launch Card */}
            <div className="flex flex-col justify-between p-4 rounded-lg bg-black/[0.025] dark:bg-white/[0.03] border border-black/5 dark:border-white/5 font-mono text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-black/5 dark:border-white/5">
                <span className="text-[#777777]">STATUS</span>
                <span className="text-[#FF5A1F] font-bold flex items-center gap-1.5 text-[11px]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                  {project.isLive ? "LIVE PRODUCTION" : "VERIFIED CODEBASE"}
                </span>
              </div>
              <div className="py-2.5 text-[11px] text-[#555555] dark:text-[#AAAAAA] leading-relaxed">
                Audited codebase with full type safety, structured endpoints, and responsive presentation.
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center justify-center gap-2 py-2 px-3.5 rounded-md bg-[#121212] dark:bg-[#F4F4F2] text-white dark:text-[#121212] font-display tracking-wider text-sm hover:bg-[#FF5A1F] dark:hover:bg-[#FF5A1F] dark:hover:text-white transition-colors duration-200"
              >
                <span>OPEN PROJECT LINK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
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
      title: "CAREBRIDGE",
      tag: "LIVE DEPLOYMENT • HEALTHCARE LOGISTICS",
      desc: "A comprehensive full-stack healthcare coordination platform connecting donors, clinics, and patients in real-time to streamline emergency medical response.",
      tech: ["JavaScript", "Vercel", "Full-Stack Web", "Emergency Response"],
      primaryStack: ["JavaScript", "Vercel Serverless", "REST APIs", "Tailwind CSS"],
      architecture: "Full-Stack Logistics SPA",
      link: "https://care-bridge-eta.vercel.app/",
      isLive: true,
    },
    {
      num: "02",
      title: "RETINAL AI",
      tag: "COMPUTER VISION • MEDICAL ML",
      desc: "Deep learning diagnostic tool that scans retinal fundus images to identify diabetes and diabetic retinopathy severity using Convolutional Neural Networks (CNN) served through a Flask API.",
      tech: ["Python", "CNN", "Machine Learning", "Flask API", "Medical Imaging"],
      primaryStack: ["Python 3.10", "TensorFlow/Keras", "CNN Architecture", "Flask REST API"],
      architecture: "Deep Learning Diagnostic API",
      link: "https://github.com/Kishoregadi44/Retinal-AI",
    },
    {
      num: "03",
      title: "CODECLIMATE",
      tag: "ENTERPRISE INTELLIGENCE • IBM WATSONX",
      desc: "AI command center for enterprise code health bridging engineering and management. Scans repositories, translates bad code into a dollar amount of Technical Debt, and automates refactoring using IBM Watsonx. Underwent a 700+ line enterprise-level architecture audit by IBM Bob.",
      tech: ["Python", "Streamlit", "IBM Watsonx", "Technical Debt Analytics", "IBM Bob Audited"],
      primaryStack: ["Python", "IBM Watsonx LLM", "Streamlit", "AST Parsing & Auditing"],
      architecture: "Enterprise AI Audit Engine",
      link: "https://github.com/Kishoregadi44/CodeClimate",
    },
    {
      num: "04",
      title: "CAREERPILOT AI",
      tag: "LIVE AGENT • GOOGLE GEMINI SDK",
      desc: "Free AI career-readiness agent for college students. Analyzes candidate resumes against target job descriptions, produces personalized career-readiness reports, identifies skill gaps, generates 30-day preparation roadmaps, and crafts tailored interview questions.",
      tech: ["React & Vite", "TypeScript", "Node.js / Express", "Google Gemini AI SDK", "Tailwind CSS"],
      primaryStack: ["React 19", "TypeScript", "Google Gemini SDK", "Express Proxy"],
      architecture: "Multimodal AI Agent Platform",
      link: "https://career-pilot-ai-swart-sigma.vercel.app/",
      isLive: true,
    },
    {
      num: "05",
      title: "CODEALPHA AI LANGUAGE TRANSLATOR",
      tag: "NLP & LOCALIZATION • OPEN SOURCE",
      desc: "Professional open-source AI-powered Language Translation Tool built with Streamlit and modern NLP translation engines. Instantly translates English text into 15 international languages without requiring API billing.",
      tech: ["Python", "Streamlit", "NLP", "Multi-Language Translation"],
      primaryStack: ["Python", "NLP Transformers", "Streamlit UI", "15 Language Tokenizers"],
      architecture: "Offline-Ready NLP Transformer",
      link: "https://github.com/Kishoregadi44/CodeAlpha_AI-powered-Language-Translation-Tool",
    },
  ];

  return (
    <section id="projects" className="py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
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
            Full-stack web applications, AI medical diagnostics, and enterprise intelligence tools built and deployed live.
          </p>
        </div>

        {/* Project Editorial Rows with continuous expansion transitions */}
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

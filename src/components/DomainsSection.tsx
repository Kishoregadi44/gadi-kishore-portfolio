import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface DomainItem {
  num: string;
  title: string;
  desc: string;
  skills: string[];
}

export function DomainsSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(0);

  const domains: DomainItem[] = [
    {
      num: "01.",
      title: "LANGUAGES",
      desc: "Core programming and web markup foundations used across AI, analytics, and interactive application work.",
      skills: [
        "Python",
        "C",
        "HTML5",
        "CSS3",
      ],
    },
    {
      num: "02.",
      title: "TECHNOLOGIES",
      desc: "Building service, data, and application foundations with technologies used across intelligent software systems.",
      skills: [
        "FastAPI",
        "Node.js",
        "scikit-learn",
        "Gemini API",
        "Supabase",
        "SQLite",
      ],
    },
    {
      num: "03.",
      title: "CORE CONCEPTS",
      desc: "Applying algorithmic thinking and machine learning fundamentals to project design, experimentation, and technical problem-solving.",
      skills: [
        "Data Structures and Algorithms",
        "Machine Learning Fundamentals",
      ],
    },
    {
      num: "04.",
      title: "TOOLS & PLATFORMS",
      desc: "Working with the development, collaboration, notebook, container, and deployment tools that support project delivery.",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Google Colab",
        "Docker",
        "Render",
      ],
    },
  ];

  return (
    <section id="domains" className="py-24 bg-[#121212] dark:bg-[#0E0E0E] text-[#F4F4F2] scroll-mt-12 rounded-3xl my-8 px-6 sm:px-12 border border-[#262626] dark:border-white/10">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-8 mb-8 border-b border-white/10 gap-6">
          <div>
            <span className="inline-block font-mono text-[11px] tracking-wider uppercase px-2.5 py-1 rounded border border-white/20 text-white/80 mb-3">
              TECHNICAL SKILLS
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-white">
              SKILLS SYSTEM
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-white/60 leading-relaxed">
            Technical skills separated from project-specific stacks, with personal interests in Formula 1 telemetry and sketching kept in the profile above.
          </p>
        </div>

        {/* Accordion List */}
        <div className="divide-y divide-white/10">
          {domains.map((item, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div key={item.num} className="py-6 transition-colors">
                <button
                  onClick={() => setActiveIdx(isOpen ? null : idx)}
                  className="w-full grid grid-cols-[60px_1fr_auto] sm:grid-cols-[110px_1fr_auto] items-baseline text-left gap-4 cursor-pointer group py-2"
                >
                  <span
                    className={`font-display text-3xl sm:text-5xl transition-colors ${
                      isOpen ? "text-[#E10600]" : "text-white/40 group-hover:text-white"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span className="font-display text-2xl sm:text-4xl lg:text-5xl tracking-wide uppercase text-white group-hover:text-[#E10600] transition-colors">
                    {item.title}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`p-2 rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#E10600] text-[#E10600] bg-[#E10600]/10"
                        : "border-white/20 text-white/50 group-hover:border-white group-hover:text-white"
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden pl-[60px] sm:pl-[110px] pt-4"
                    >
                      <p className="text-white/70 text-sm sm:text-base max-w-2xl leading-relaxed mb-6 font-normal">
                        {item.desc}
                      </p>

                      <div className="flex flex-wrap gap-2 pb-3">
                        {item.skills.map((skill) => (
                          <motion.span
                            key={skill}
                            whileHover={{ scale: 1.05, y: -1 }}
                            className="font-mono text-xs px-3 py-1.5 rounded bg-[#1F1F1F] border border-[#333333] text-white/90 cursor-default"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

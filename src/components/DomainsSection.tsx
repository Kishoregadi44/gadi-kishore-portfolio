import { useState, type KeyboardEvent } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

interface DomainItem {
  num: string;
  title: string;
  desc: string;
  skills: string[];
}

export function DomainsSection() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveIdx(activeIdx === idx ? null : idx);
    }
  };

  const domains: DomainItem[] = [
    {
      num: "01.",
      title: "LANGUAGES",
      desc: "Programming languages used across backend systems, data workflows, AI applications, and interactive software.",
      skills: [
        "Python",
        "C",
        "SQL",
        "TypeScript",
        "HTML5",
        "CSS3",
      ],
    },
    {
      num: "02.",
      title: "AI / ML",
      desc: "Libraries, model APIs, and computer vision tools used to build and evaluate machine learning and generative AI systems.",
      skills: [
        "Gemini API",
        "OpenRouter",
        "TensorFlow",
        "Keras",
        "scikit-learn",
        "OpenCV",
        "MobileNetV2",
      ],
    },
    {
      num: "03.",
      title: "BACKEND & DATABASES",
      desc: "Backend frameworks and storage systems used to build reliable APIs, task workers, automation platforms, and data applications.",
      skills: [
        "FastAPI",
        "Flask",
        "Node.js",
        "REST APIs",
        "PostgreSQL",
        "SQLite",
        "Supabase",
        "Firebase",
      ],
    },
    {
      num: "04.",
      title: "TESTING, AUTOMATION & TOOLS",
      desc: "Engineering tools used for testing, CI/CD, scraping, deployment, collaboration, and reproducible development.",
      skills: [
        "Pytest",
        "Git",
        "GitHub",
        "GitHub Actions",
        "BeautifulSoup",
        "Docker",
        "Render",
        "VS Code",
        "Google Colab",
      ],
    },
    {
      num: "05.",
      title: "CORE CONCEPTS",
      desc: "Foundational concepts applied throughout my AI, backend, automation, and data projects.",
      skills: [
        "Data Structures and Algorithms",
        "Machine Learning Fundamentals",
        "Structured Output Validation",
        "Idempotency",
        "Duplicate Prevention",
        "ETL Pipelines",
        "API Integration",
      ],
    },
  ];

  return (
    <section
      id="domains"
      className="w-full py-24 sm:py-28 bg-[#121212] dark:bg-[#0E0E0E] text-[#F4F4F2] scroll-mt-12 border-b border-white/10"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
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

        {/* Editorial Hover / Click Accordion List */}
        <div
          onMouseLeave={() => setActiveIdx(null)}
          className="divide-y divide-white/10"
        >
          {domains.map((item, idx) => {
            const isOpen = activeIdx === idx;
            const isDimmed = activeIdx !== null && !isOpen;
            return (
              <div
                key={item.num}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                className={`py-6 transition-opacity duration-300 ${isDimmed ? "opacity-55" : "opacity-100"}`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIdx(isOpen ? null : idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  aria-expanded={isOpen}
                  className="w-full grid grid-cols-[60px_1fr_auto] sm:grid-cols-[110px_1fr_auto] items-baseline text-left gap-4 cursor-pointer group py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E10600] rounded"
                >
                  <span
                    className={`font-display text-3xl sm:text-5xl transition-colors ${
                      isOpen ? "text-[#E10600]" : "text-white/40 group-hover:text-[#E10600]"
                    }`}
                  >
                    {item.num}
                  </span>
                  <span
                    className={`font-display text-2xl sm:text-4xl lg:text-5xl tracking-wide uppercase transition-colors ${
                      isOpen ? "text-[#E10600]" : "text-white group-hover:text-[#E10600]"
                    }`}
                  >
                    {item.title}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.25 }}
                    className={`p-2 rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#E10600] text-[#E10600] bg-[#E10600]/10"
                        : "border-white/20 text-white/50 group-hover:border-[#E10600] group-hover:text-[#E10600]"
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
                      transition={{ duration: prefersReducedMotion ? 0.12 : 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden pl-[60px] sm:pl-[110px] pt-4"
                    >
                      <p className="text-white/75 text-sm sm:text-base max-w-2xl leading-relaxed mb-5 font-normal">
                        {item.desc}
                      </p>

                      <div className="flex flex-wrap gap-x-4 gap-y-2 pb-3 font-mono text-xs sm:text-sm text-white/90">
                        {item.skills.map((skill, sIdx) => (
                          <span key={skill} className="inline-flex items-center gap-4">
                            <span>{skill}</span>
                            {sIdx < item.skills.length - 1 && (
                              <span className="text-white/25" aria-hidden="true">•</span>
                            )}
                          </span>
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

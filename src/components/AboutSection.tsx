import { motion, useReducedMotion } from "motion/react";
import { Gauge, Palette, Cpu, Zap, Sparkles } from "lucide-react";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const cards = [
    {
      icon: <Zap className="w-5 h-5 text-[#E10600]" />,
      title: "AI AGENTS & AUTOMATION",
      desc: "Building multi-step LLM workflows, structured output pipelines, approval systems, and intelligent automation.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#38BDF8]" />,
      title: "PYTHON BACKEND SYSTEMS",
      desc: "Developing FastAPI and Flask APIs connected to databases, external services, background workers, and automation tools.",
    },
    {
      icon: <Palette className="w-5 h-5 text-[#A855F7]" />,
      title: "COMPUTER VISION & ML",
      desc: "Exploring transfer learning, image preprocessing, model evaluation, and deployable inference applications.",
    },
    {
      icon: <Gauge className="w-5 h-5 text-[#EAB308]" />,
      title: "DATA & PREDICTIVE ANALYTICS",
      desc: "Building ETL pipelines, statistical forecasting systems, telemetry analytics, and interactive data applications.",
    },
  ];

  return (
    <section
      id="about"
      className="w-full bg-[#111111] dark:bg-[#0E0E0E] text-white py-24 sm:py-28 scroll-mt-20 border-t border-b border-white/10 relative overflow-hidden"
    >
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E10600]/8 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1240px] mx-auto px-5 sm:px-8 relative z-10"
      >

        {/* Profile Split: ProfileCard on Left, Bio on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          {/* Left Column: Clean Internal Portrait Frame (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[320px] select-none"
            >
              <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10 text-[11px] font-mono text-white/60">
                <span className="uppercase tracking-wider text-white/80">GADI KISHORE</span>
                <span className="text-[10px] text-emerald-400 tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  ONLINE
                </span>
              </div>

              <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/10">
                <img
                  src="/kishore_original.jpeg"
                  alt="Gadi Kishore portrait"
                  className="w-full h-full object-cover object-[50%_15%] select-none"
                  style={{ filter: "none", WebkitFilter: "none", transform: "none" }}
                  loading="eager"
                  draggable={false}
                />
                <div className="absolute bottom-3 left-3 pointer-events-none">
                  <span className="font-mono text-[10px] bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded text-white/90 uppercase tracking-wider">
                    VISAKHAPATNAM, IN
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Bio & Highlights (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block font-mono text-[11px] tracking-widest text-[#E10600] uppercase border border-[#E10600]/30 bg-[#E10600]/10 px-2.5 py-0.5 rounded">
                STUDENT PROFILE
              </span>
              <span className="font-mono text-[11px] text-white/50 uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#E10600]" />
                AI / GEN AI ENGINEER INTERN CANDIDATE
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl tracking-wide uppercase text-[#F4F4F2] leading-[0.95] mb-6">
              HEY — I’M KISHORE
            </h2>

            <p className="text-[#D4D4D4] text-base sm:text-lg leading-relaxed mb-5">
              I am pursuing a B.Tech in Artificial Intelligence and Data Science at Vignan’s Institute of Information Technology from 2024 to 2028, based in Visakhapatnam, India. My current SGPA is 7.5.
            </p>

            <p className="text-[#A3A3A3] text-sm sm:text-base leading-relaxed mb-4">
              My work focuses on Python backend systems, LLM agents, intelligent automation, computer vision, predictive analytics, and tested software workflows. I enjoy designing systems that connect models, APIs, databases, automation tools, and user-facing applications.
            </p>

            <p className="text-[#888888] text-sm sm:text-base leading-relaxed mb-8">
              Outside engineering, I follow Formula 1 and enjoy sketching.
            </p>

            {/* Quick Status Labels */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 border-t border-white/10 text-xs font-mono uppercase tracking-wider text-white/80">
              <span>
                <span className="text-[#38BDF8] font-bold">FOCUS:</span> AI / GEN AI ENGINEERING
              </span>
              <span>
                <span className="text-[#16A34A] font-bold">STATUS:</span> OPEN TO INTERNSHIPS
              </span>
            </div>
          </div>
        </div>

        {/* Clean Editorial Focus List (Divider Lines, No Floating Boxes) */}
        <div className="border-t border-white/15 pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, delay: prefersReducedMotion ? 0 : idx * 0.06 }}
              className="border-t border-white/10 pt-5"
            >
              <div className="flex items-center gap-2 mb-2.5 text-white/80">
                {card.icon}
                <h3 className="font-display text-xl tracking-wide text-[#F4F4F2]">
                  {card.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#999999] leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

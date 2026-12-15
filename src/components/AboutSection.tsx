import { motion, useReducedMotion } from "motion/react";
import { Gauge, Palette, Cpu, Zap, Sparkles } from "lucide-react";

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  const cards = [
    {
      icon: <Gauge className="w-5 h-5 text-[#E10600]" />,
      title: "F1 & TELEMETRY SYSTEMS",
      desc: "Passionate about motorsport engineering, live timing dashboards, lap comparison visualizers, and race telemetry models.",
    },
    {
      icon: <Palette className="w-5 h-5 text-[#38BDF8]" />,
      title: "SKETCHING & DESIGN",
      desc: "Passionate about sketching, visual layout design, wireframing interfaces, and translating creative concepts into interactive web apps.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-[#A855F7]" />,
      title: "AI & MACHINE LEARNING",
      desc: "Exploring deep learning pipelines, CNN diagnostic systems, and Python algorithms validated by IBM and Google.",
    },
    {
      icon: <Zap className="w-5 h-5 text-[#EAB308]" />,
      title: "HACKATHON MINDSET",
      desc: "Active competitor in national and international tech challenges including Google Build with AI and IBM Bob.",
    },
  ];

  return (
    <section id="about" className="py-20 scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl border border-[rgba(18,18,18,0.14)] dark:border-[#262626] bg-[#111111] text-white p-6 sm:p-10 md:p-14 shadow-2xl relative overflow-hidden"
      >
        {/* Subtle Ambient Radial Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#E10600]/8 rounded-full blur-3xl pointer-events-none" />

        {/* Profile Split: ProfileCard on Left, Bio on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          {/* Left Column: Profile Card Frame (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* ProfileCard */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : {
                      scale: 1.015,
                      y: -3,
                      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              className="group relative p-4 sm:p-5 rounded-3xl cursor-default select-none shadow-2xl transition-colors duration-400"
            >
              {/* 1. Background */}
              <div className="absolute inset-0 rounded-3xl bg-[#161616] border border-[#2D2D2D] transition-colors duration-400 group-hover:border-[#FF5A1F]/40 shadow-xl" />

              {/* 2. Grid/noise overlay */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none opacity-20 transition-opacity duration-400 group-hover:opacity-30"
                style={{
                  backgroundImage: `linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
                                    linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)`,
                  backgroundSize: "20px 20px",
                }}
                aria-hidden="true"
              />

              {/* 3. Orange interaction layer */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-400 opacity-0 group-hover:opacity-100 ring-1 ring-[#FF5A1F]/35"
                aria-hidden="true"
              >
                <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#FF5A1F] rounded-tl" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#FF5A1F] rounded-tr" />
                <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#FF5A1F] rounded-bl" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#FF5A1F] rounded-br" />
              </div>

              {/* Telemetry Header Bar */}
              <div className="relative z-10 flex items-center justify-between pb-3 mb-3 border-b border-[#2A2A2A] text-[11px] font-mono text-white/70">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A1F] animate-pulse" />
                  <span className="font-semibold uppercase tracking-wider text-white">
                    GADI KISHORE
                  </span>
                </div>
                <span className="text-[10px] text-emerald-400 font-mono tracking-wider flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  ONLINE
                </span>
              </div>

              {/* Image Frame Container */}
              <div className="relative z-10 w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#2D2D2D] transition-colors duration-400 group-hover:border-[#FF5A1F]/40">
                {/* 4. Original Image — plain raster <img>, zero filters/transforms on the image itself.
                     The motion.div wrapper handles the entrance animation (opacity/translateY/scale).
                     On hover the parent card (motion.div above) provides the scale:1.015 lift. */}
                <motion.div
                  className="w-full h-full"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.85,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <img
                    src="/kishore_original.jpeg"
                    alt="Gadi Kishore portrait"
                    className="w-full h-full object-cover object-[50%_15%] select-none"
                    style={{ filter: "none", WebkitFilter: "none", transform: "none" }}
                    loading="eager"
                    draggable={false}
                  />
                </motion.div>

                {/* Status Badge */}
                <div className="absolute bottom-3 right-3 pointer-events-none z-20">
                  <span className="font-mono text-[10px] bg-[#121212]/90 backdrop-blur-md border border-[#FF5A1F]/60 px-2.5 py-1 rounded text-[#FF5A1F] uppercase font-semibold tracking-wider shadow-md flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A1F] animate-pulse" />
                    ACTIVE NODE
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
                ASPIRING AI ENGINEER
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl tracking-wide uppercase text-[#F4F4F2] leading-[0.95] mb-6">
              HEY — I'M KISHORE
            </h2>

            <p className="text-[#B3B3B3] text-base sm:text-lg leading-relaxed mb-6">
              I am pursuing a{" "}
              <strong className="text-white font-medium">
                B.Tech in Artificial Intelligence and Data Science
              </strong>{" "}
              at Vignan's Institute of Information Technology (2024–2028), based in Visakhapatnam, India. My current SGPA is 7.5.
            </p>

            <p className="text-[#999999] text-sm sm:text-base leading-relaxed mb-6">
              My work explores AI agents, intelligent automation, predictive analytics, and computer vision. Beyond core programming, I am an avid{" "}
              <strong className="text-white font-medium">Formula 1 enthusiast</strong>{" "}
              with a deep interest in motorsport telemetry, race strategy analytics, and timing visualizers. I pair technical engineering with a passion for{" "}
              <strong className="text-white font-medium">creative sketching</strong>, translating pencil-and-paper concepts into high-precision, interactive software systems.
            </p>

            {/* Quick Stats Badges */}
            <div className="flex flex-wrap gap-3 pt-2">
              <div className="px-3 py-1.5 rounded-lg bg-[#181818] border border-[#2a2a2a] text-xs font-mono text-white/80">
                <span className="text-[#38BDF8] font-bold">FOCUS:</span> AI/ML & F1 Telemetry
              </div>
              <div className="px-3 py-1.5 rounded-lg bg-[#181818] border border-[#2a2a2a] text-xs font-mono text-white/80">
                <span className="text-[#16A34A] font-bold">STATUS:</span> Open for Opportunities
              </div>
            </div>
          </div>
        </div>

        {/* Bento Grid Features */}
        <div className="border-t border-[#262626] pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4, borderColor: "#404040" }}
              className="p-5 rounded-xl border border-[#222222] bg-[#161616] transition-all hover:bg-[#1a1a1a]"
            >
              <div className="flex items-center gap-2.5 mb-3">
                <div className="p-2 rounded-lg bg-[#222222] border border-[#333333]">
                  {card.icon}
                </div>
                <h3 className="font-display text-lg tracking-wide text-[#F1F1F1]">
                  {card.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#888888] leading-relaxed">
                {card.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

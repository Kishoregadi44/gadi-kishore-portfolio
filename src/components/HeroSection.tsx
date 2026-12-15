import { motion } from "motion/react";
import { Globe } from "./magicui/globe";
import { ArrowDown, ArrowUpRight, Compass, Sparkles } from "lucide-react";
import { ResumeDownload } from "./ResumeDownload";

export function HeroSection() {
  return (
    <section className="min-h-[88vh] pt-32 pb-16 border-b border-[rgba(18,18,18,0.16)] dark:border-white/10 flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column (7 cols on lg) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col justify-center"
        >
          {/* Status Badge */}
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase px-3 py-1 rounded-full border border-[rgba(18,18,18,0.2)] dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#121212] dark:text-[#F4F4F2]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]"></span>
              </span>
              ASPIRING AI ENGINEER
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] tracking-wider text-black/60 dark:text-white/60 uppercase">
              <Sparkles className="w-3 h-3 text-[#E10600]" />
              PYTHON | AI AGENTS & AUTOMATION
            </span>
          </div>

          {/* Large Hero Title */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[88px] leading-[0.92] tracking-tight uppercase text-[#121212] dark:text-[#F4F4F2] mb-7">
            ASPIRING AI ENGINEER.<br />
            PYTHON.<br />
            AI AGENTS & AUTOMATION.
          </h1>

          <p className="text-lg sm:text-xl text-[#333333] dark:text-[#B3B3B3] leading-relaxed max-w-xl mb-9 font-normal">
            I'm <strong className="font-semibold text-[#121212] dark:text-white">Gadi Kishore</strong>, an aspiring AI Engineer with foundations in Python, data structures, and machine learning. I build AI agents, intelligent automation, predictive analytics, and computer vision projects with an emphasis on project design and technical problem-solving.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <motion.a
              href="#about"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-[#121212] dark:bg-[#F4F4F2] text-[#F4F4F2] dark:text-[#121212] px-6 py-3 rounded-md font-display text-lg tracking-wider hover:bg-[#2a2a2a] dark:hover:bg-white transition-colors shadow-sm"
            >
              <span>EXPLORE PROFILE</span>
              <ArrowDown className="w-4 h-4" />
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 bg-transparent text-[#121212] dark:text-[#F4F4F2] border border-[rgba(18,18,18,0.22)] dark:border-white/20 hover:border-[#121212] dark:hover:border-white hover:bg-black/4 dark:hover:bg-white/5 px-6 py-3 rounded-md font-display text-lg tracking-wider transition-colors"
            >
              <span>LET'S CONNECT</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>

            <ResumeDownload />
          </div>
        </motion.div>

        {/* Right Column (5 cols on lg) - MAGICUI GLOBE on front page right most part */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div className="w-full relative rounded-2xl border-2 border-[#121212] dark:border-white/20 bg-white/70 dark:bg-[#151515]/90 backdrop-blur-sm p-5 shadow-[8px_8px_0px_#121212] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.08)] transition-transform hover:-translate-y-1 hover:shadow-[12px_12px_0px_#121212] dark:hover:shadow-[12px_12px_0px_rgba(255,255,255,0.12)]">
            {/* Header Telemetry bar */}
            <div className="flex items-center justify-between border-b border-black/10 dark:border-white/10 pb-3 mb-2 font-mono text-xs">
              <div className="flex items-center gap-2 text-[#121212] dark:text-[#F4F4F2]">
                <Compass className="w-3.5 h-3.5 text-[#E10600] animate-spin" style={{ animationDuration: '10s' }} />
                <span className="font-semibold tracking-wider uppercase">GLOBAL NODE // VISAKHAPATNAM</span>
              </div>
              <span className="text-[10px] text-black/50 dark:text-white/50 tracking-widest hidden sm:inline">
                17.68° N, 83.21° E
              </span>
            </div>

            {/* The 3D Interactive WebGL Globe */}
            <div className="relative py-2 flex items-center justify-center overflow-hidden">
              <Globe className="w-full max-w-[380px]" />
              
              {/* Subtle visual telemetry overlay badges */}
              <div className="absolute top-2 left-2 pointer-events-none">
                <span className="font-mono text-[10px] bg-white/90 dark:bg-black/80 border border-black/10 dark:border-white/15 px-2 py-0.5 rounded text-black/70 dark:text-white/80 uppercase">
                  ACTIVE HUB: INDIA
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

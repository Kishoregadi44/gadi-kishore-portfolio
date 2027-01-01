import { motion } from "motion/react";
import { HeroGadget } from "./gadget/HeroGadget";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";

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
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider uppercase px-3 py-1 rounded-full border border-[rgba(18,18,18,0.2)] dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#121212] dark:text-[#F4F4F2]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A34A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A]"></span>
              </span>
              OPEN TO AI / GEN AI INTERNSHIPS
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-black/70 dark:text-white/70 uppercase">
              <Sparkles className="w-3 h-3 text-[#E10600] shrink-0" />
              <span>PYTHON | FASTAPI | LLM AGENTS</span>
            </span>
          </div>

          {/* Large Hero Title */}
          <h1 className="font-display text-5xl sm:text-7xl lg:text-[84px] leading-[0.94] tracking-tight uppercase text-[#121212] dark:text-[#F4F4F2] mb-7">
            <span className="block">GADI KISHORE</span>
            {" "}
            <br className="hidden" />
            <span className="block text-[#E10600]">AI / GEN AI ENGINEER</span>
            {" "}
            <br className="hidden" />
            <span className="block">INTERN CANDIDATE</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#333333] dark:text-[#B3B3B3] leading-relaxed max-w-xl mb-9 font-normal">
            I am a B.Tech Artificial Intelligence and Data Science undergraduate building Python backend APIs, multi-step LLM agent pipelines, and tested automation workflows. My projects focus on AI agents, intelligent automation, computer vision, predictive analytics, and reliable software systems.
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

          </div>
        </motion.div>

        {/* Right Column (5 cols on lg) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <HeroGadget />
        </motion.div>
      </div>
    </section>
  );
}

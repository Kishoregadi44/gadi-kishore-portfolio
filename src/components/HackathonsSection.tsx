import { motion } from "motion/react";
import { Award } from "lucide-react";

export function HackathonsSection() {
  return (
    <section id="hackathons" className="py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-8 mb-8 border-b border-[rgba(18,18,18,0.16)] dark:border-white/10 gap-6">
          <div>
            <span className="inline-block font-mono text-[11px] tracking-wider uppercase px-2.5 py-1 rounded border border-[rgba(18,18,18,0.2)] dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#121212] dark:text-[#F4F4F2] mb-3">
              COMPETITIVE SPRINTS
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-[#121212] dark:text-[#F4F4F2]">
              HACKATHONS & CHALLENGES
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#666666] dark:text-[#A0A0A0] leading-relaxed">
            National and global competitive engineering challenges, prototyping sprints, and AI hackathons.
          </p>
        </div>

        {/* Big Hackathon Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Google Build with AI */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, boxShadow: "12px 12px 0px #121212" }}
            transition={{ duration: 0.3 }}
            className="hackathon-card-big bg-white dark:bg-[#151515] border-2 border-[#121212] dark:border-white/20 rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-[8px_8px_0px_#121212] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.08)] min-h-[380px]"
          >
            <div className="flex items-center justify-between border-b border-[#ECECE8] dark:border-white/10 pb-4 mb-6">
              <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#444] dark:text-[#A0A0A0]">
                GOOGLE FOR DEVELOPERS • HACK2SKILL
              </span>
              <span className="bg-[#121212] dark:bg-white/15 text-white font-mono text-[10px] px-2.5 py-1 rounded tracking-wider uppercase">
                OFFICIAL PROTOTYPE
              </span>
            </div>

            <div className="flex items-center justify-center py-10">
              {/* Official Google 4-Color Wordmark SVG */}
              <svg className="h-16 sm:h-20 w-auto max-w-[270px]" viewBox="0 0 272 92">
                <path fill="#EA4335" d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
                <path fill="#FBBC05" d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.86 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"/>
                <path fill="#4285F4" d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.45zm-8.99 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"/>
                <path fill="#34A853" d="M225 3v65h-9.5V3h9.5z"/>
                <path fill="#EA4335" d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-13.86-8.15l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"/>
                <path fill="#4285F4" d="M35.29 41.41V32H67.4c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.43 9.66C16.05 69.35 0 53.79 0 34.68 0 15.56 16.05 0 35.29 0c10.5 0 17.98 4.12 23.61 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.2s10.84 25.2 24.7 25.2c8.99 0 14.11-3.61 17.39-6.89 2.69-2.69 4.45-6.55 5.12-11.51H35.29z"/>
              </svg>
            </div>

            <div className="border-t border-[#ECECE8] dark:border-white/10 pt-5">
              <div className="flex items-center gap-2 text-[#EA4335] mb-1.5 font-mono text-xs font-semibold">
                <Award className="w-4 h-4" />
                <span>GLOBAL SOLUTION CHALLENGE 2026</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl tracking-wide uppercase text-[#121212] dark:text-[#F4F4F2] mb-2">
                BUILD WITH AI CHALLENGE
              </h3>
              <p className="text-sm text-[#555555] dark:text-[#B0B0B0] leading-relaxed">
                Certified participation and prototype submission for the global Google Solution Challenge 2026. (ID: 2026H2SO7SCBWAI-PS05980)
              </p>
            </div>
          </motion.div>

          {/* Card 2: IBM Bob Hackathon */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, boxShadow: "12px 12px 0px #121212" }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="hackathon-card-big bg-white dark:bg-[#151515] border-2 border-[#121212] dark:border-white/20 rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-[8px_8px_0px_#121212] dark:shadow-[8px_8px_0px_rgba(255,255,255,0.08)] min-h-[380px]"
          >
            <div className="flex items-center justify-between border-b border-[#ECECE8] dark:border-white/10 pb-4 mb-6">
              <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#444] dark:text-[#A0A0A0]">
                IBM • LABLAB.AI
              </span>
              <span className="bg-[#121212] dark:bg-white/15 text-white font-mono text-[10px] px-2.5 py-1 rounded tracking-wider uppercase">
                GLOBAL AI SPRINT
              </span>
            </div>

            <div className="flex items-center justify-center py-10">
              {/* Official IBM 8-Bar Logo SVG */}
              <svg className="h-16 sm:h-20 w-auto max-w-[250px]" viewBox="0 0 1075 401" fill="#1F70C1" xmlns="http://www.w3.org/2000/svg">
                <rect x="0" y="0" width="286" height="31"/>
                <rect x="0" y="53" width="286" height="31"/>
                <rect x="85" y="106" width="116" height="31"/>
                <rect x="85" y="159" width="116" height="31"/>
                <rect x="85" y="212" width="116" height="31"/>
                <rect x="85" y="265" width="116" height="31"/>
                <rect x="0" y="318" width="286" height="31"/>
                <rect x="0" y="371" width="286" height="31"/>
                <rect x="344" y="0" width="232" height="31"/>
                <rect x="344" y="53" width="246" height="31"/>
                <rect x="344" y="106" width="116" height="31"/><rect x="522" y="106" width="76" height="31"/>
                <rect x="344" y="159" width="116" height="31"/><rect x="506" y="159" width="94" height="31"/>
                <rect x="344" y="212" width="248" height="31"/>
                <rect x="344" y="265" width="116" height="31"/><rect x="532" y="265" width="78" height="31"/>
                <rect x="344" y="318" width="254" height="31"/>
                <rect x="344" y="371" width="240" height="31"/>
                <rect x="682" y="0" width="116" height="31"/><rect x="959" y="0" width="116" height="31"/>
                <rect x="682" y="53" width="144" height="31"/><rect x="931" y="53" width="144" height="31"/>
                <rect x="682" y="106" width="176" height="31"/><rect x="899" y="106" width="176" height="31"/>
                <rect x="682" y="159" width="116" height="31"/><rect x="829" y="159" width="99" height="31"/><rect x="959" y="159" width="116" height="31"/>
                <rect x="682" y="212" width="116" height="31"/><rect x="857" y="212" width="43" height="31"/><rect x="959" y="212" width="116" height="31"/>
                <rect x="682" y="265" width="116" height="31"/><rect x="959" y="265" width="116" height="31"/>
                <rect x="682" y="318" width="116" height="31"/><rect x="959" y="318" width="116" height="31"/>
                <rect x="682" y="371" width="116" height="31"/><rect x="959" y="371" width="116" height="31"/>
              </svg>
            </div>

            <div className="border-t border-[#ECECE8] dark:border-white/10 pt-5">
              <div className="flex items-center gap-2 text-[#1F70C1] mb-1.5 font-mono text-xs font-semibold">
                <Award className="w-4 h-4" />
                <span>WATSONX & AGENTIC ARCHITECTURES</span>
              </div>
              <h3 className="font-display text-2xl sm:text-4xl tracking-wide uppercase text-[#121212] dark:text-[#F4F4F2] mb-2">
                IBM BOB HACKATHON
              </h3>
              <p className="text-sm text-[#555555] dark:text-[#B0B0B0] leading-relaxed">
                Fast-paced international software engineering sprint developing agentic AI solutions powered by IBM enterprise tools.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

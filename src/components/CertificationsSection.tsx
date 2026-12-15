import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function CertificationsSection() {
  const certs = [
    {
      issuer: "AICTE • EDUSKILLS",
      tag: "INTERNSHIP",
      tagColor: "text-[#E10600]",
      title: "AI-ML VIRTUAL INTERNSHIP",
      desc: "AI and machine learning virtual internship completed through the AICTE and EduSkills program.",
      logo: (
        <div className="font-display text-3xl sm:text-4xl tracking-wide text-[#E10600] text-center">
          AI-ML
          <span className="block text-base text-[#555555] dark:text-[#A0A0A0] tracking-widest">AICTE × EDUSKILLS</span>
        </div>
      ),
    },
    {
      issuer: "COGNITIVE CLASS • IBM",
      tag: "DATA SCIENCE",
      tagColor: "text-[#2563EB]",
      title: "PYTHON 101 FOR DATA SCIENCE",
      desc: "Certified by IBM Developer Skills Network for pandas, numpy, and ML data structures.",
      logo: (
        <svg className="h-10 sm:h-12 w-auto max-w-[180px]" viewBox="0 0 1075 401" fill="#1F70C1" xmlns="http://www.w3.org/2000/svg">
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
      ),
    },
    {
      issuer: "DELOITTE • FORAGE",
      tag: "ENTERPRISE",
      tagColor: "text-[#16A34A]",
      title: "TECHNOLOGY JOB SIMULATION",
      desc: "Practical enterprise engineering covering structured coding standards, logic, and testing.",
      logo: (
        <div className="font-body font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] dark:text-white">
          Deloitte<span className="text-[#86BC25] text-4xl sm:text-5xl">.</span>
        </div>
      ),
    },
    {
      issuer: "CISCO NETWORKING ACADEMY",
      tag: "SYSTEMS",
      tagColor: "text-[#0284C7]",
      title: "PYTHON ESSENTIALS 1",
      desc: "Python fundamentals credential from Cisco Networking Academy.",
      logo: (
        <div className="font-body font-black text-3xl sm:text-4xl tracking-widest text-[#049FD9]">
          CISCO
        </div>
      ),
    },
    {
      issuer: "HACKERRANK",
      tag: "ALGORITHMS",
      tagColor: "text-[#16A34A]",
      title: "PYTHON (BASIC) SKILL CERTIFIED",
      desc: "Standardized problem-solving assessment verifying syntax, logic, and algorithmic performance.",
      logo: (
        <div className="flex items-center gap-2">
          <div className="bg-[#00EA64] text-[#111] font-display text-2xl w-9 h-9 rounded flex items-center justify-center font-bold">
            H
          </div>
          <span className="font-display text-2xl sm:text-3xl tracking-wider text-[#111] dark:text-white">
            HACKERRANK
          </span>
        </div>
      ),
    },
  ];

  return (
    <section id="credentials" className="py-20 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end pb-8 mb-8 border-b border-[rgba(18,18,18,0.16)] dark:border-white/10 gap-6">
          <div>
            <span className="inline-block font-mono text-[11px] tracking-wider uppercase px-2.5 py-1 rounded border border-[rgba(18,18,18,0.2)] dark:border-white/15 bg-white/60 dark:bg-white/5 text-[#121212] dark:text-[#F4F4F2] mb-3">
              CERTIFICATIONS
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-[#121212] dark:text-[#F4F4F2]">
              TOP CERTIFICATIONS
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#666666] dark:text-[#A0A0A0] leading-relaxed">
            Five foundational credentials spanning AI/ML, Python, enterprise development, and programming fundamentals.
          </p>
        </div>

        {/* 2x2 Cert Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, boxShadow: "8px 8px 0px #121212" }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className="cert-card-clean bg-white dark:bg-[#151515] border-2 border-[#121212] dark:border-white/20 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-[6px_6px_0px_#121212] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.08)] min-h-[300px]"
            >
              <div className="flex items-center justify-between border-b border-[#ECECE8] dark:border-white/10 pb-3.5 mb-4">
                <span className="font-mono text-xs uppercase tracking-wider font-semibold text-[#444] dark:text-[#A0A0A0]">
                  {cert.issuer}
                </span>
                <span className={`font-mono text-xs font-bold uppercase tracking-wider ${cert.tagColor}`}>
                  {cert.tag}
                </span>
              </div>

              <div className="flex items-center justify-center py-6">
                {cert.logo}
              </div>

              <div className="border-t border-[#ECECE8] dark:border-white/10 pt-4">
                <div className="flex items-center gap-1.5 text-xs text-[#16A34A] font-mono mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>CERTIFICATION</span>
                </div>
                <h3 className="font-display text-2xl tracking-wide uppercase text-[#121212] dark:text-[#F4F4F2] mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] dark:text-[#B0B0B0] leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

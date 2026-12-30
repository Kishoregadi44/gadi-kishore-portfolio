import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function CertificationsSection() {
  const certs = [
    {
      issuer: "OPENAI ACADEMY",
      tag: "PATHWAY COMPLETION",
      tagColor: "text-[#10A37F]",
      credentialType: "PATHWAY COMPLETION CERTIFICATE",
      title: "APPLY AI AT WORK PATHWAY",
      desc: "Completed all three Apply AI at Work pathway courses and passed each assessment with a score of 80% or higher.",
      meta: "Credential ID: 205611710 • Issued: December 30, 2026 • Expires: June 30, 2027",
      featured: true,
      logo: (
        <div className="font-display text-4xl sm:text-5xl tracking-wide text-[#121212] dark:text-white text-center">
          OPENAI
          <span className="block text-sm text-[#10A37F] tracking-[0.25em] mt-1">ACADEMY</span>
        </div>
      ),
    },
    {
      issuer: "HARVARD UNIVERSITY",
      tag: "COURSE CERTIFICATE",
      tagColor: "text-[#A51C30]",
      credentialType: "COURSE COMPLETION CERTIFICATE",
      title: "CS50’S INTRODUCTION TO PROGRAMMING WITH PYTHON",
      desc: "Harvard University’s programming course covering Python fundamentals, functions, exceptions, file I/O, regular expressions, object-oriented programming, and testing.",
      logo: (
        <div className="font-display text-3xl sm:text-4xl tracking-wide text-[#A51C30] text-center">
          CS50P
          <span className="block text-sm text-[#555555] dark:text-[#A0A0A0] tracking-widest mt-1">HARVARD UNIVERSITY</span>
        </div>
      ),
    },
    {
      issuer: "AICTE & EDUSKILLS",
      tag: "INTERNSHIP CERTIFICATE",
      tagColor: "text-[#E10600]",
      credentialType: "INTERNSHIP COMPLETION CERTIFICATE",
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
      issuer: "IBM COGNITIVE CLASS",
      tag: "COURSE CERTIFICATE",
      tagColor: "text-[#2563EB]",
      credentialType: "COURSE CERTIFICATE",
      title: "PYTHON 101 FOR DATA SCIENCE",
      desc: "Python and data-science foundations covering programming, numerical data handling, pandas, NumPy, and introductory machine-learning workflows.",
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
      issuer: "DELOITTE FORAGE",
      tag: "JOB SIMULATION",
      tagColor: "text-[#16A34A]",
      credentialType: "JOB SIMULATION COMPLETION CERTIFICATE",
      title: "TECHNOLOGY JOB SIMULATION",
      desc: "Practical technology job simulation involving structured problem-solving, coding standards, logic, and software engineering tasks.",
      logo: (
        <div className="font-body font-extrabold text-3xl sm:text-4xl tracking-tight text-[#111111] dark:text-white">
          Deloitte<span className="text-[#86BC25] text-4xl sm:text-5xl">.</span>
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
              CERTIFICATES & CREDENTIALS
            </span>
            <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-[#121212] dark:text-[#F4F4F2]">
              CERTIFICATES & CREDENTIALS
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#666666] dark:text-[#A0A0A0] leading-relaxed">
            Selected certificates and credentials spanning AI/GenAI, Python programming, AI/ML, data science, and software engineering.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -4, boxShadow: "8px 8px 0px #121212" }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className={`cert-card-clean bg-white dark:bg-[#151515] border-2 rounded-xl p-6 sm:p-8 flex flex-col justify-between shadow-[6px_6px_0px_#121212] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.08)] min-h-[300px] ${
                cert.featured
                  ? "md:col-span-2 border-[#10A37F] dark:border-[#10A37F]"
                  : "border-[#121212] dark:border-white/20"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ECECE8] dark:border-white/10 pb-3.5 mb-4">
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
                  <span>{cert.credentialType}</span>
                </div>
                <h3 className="font-display text-2xl tracking-wide uppercase text-[#121212] dark:text-[#F4F4F2] mb-1">
                  {cert.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#666666] dark:text-[#B0B0B0] leading-relaxed">
                  {cert.desc}
                </p>
                {cert.meta && (
                  <p className="mt-2 font-mono text-[11px] text-[#555555] dark:text-[#9CA3AF]">
                    {cert.meta}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

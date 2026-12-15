import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import { HyperText } from "./magicui/hyper-text";
import { ArrowUpRight } from "lucide-react";
import { AnimatedThemeToggler } from "./magicui/animated-theme-toggler";
import { ResumeDownload } from "./ResumeDownload";

export function Navbar() {
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      id="top"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-40 px-4 sm:px-8 py-3.5 transition-all duration-300 pointer-events-none flex justify-between items-center ${
        scrolled
          ? "backdrop-blur-md bg-[#EFEFED]/85 dark:bg-[#0E0E0E]/85 border-b border-black/8 dark:border-white/10 shadow-xs"
          : ""
      }`}
    >
      {/* Brand Logo with HyperText */}
      <a
        href="#top"
        className="pointer-events-auto flex items-center gap-2.5 text-[#121212] dark:text-[#F4F4F2] group no-underline"
      >
        <div className="w-2 h-2 rounded-full bg-[#E10600] group-hover:scale-150 transition-transform duration-300" />
        <HyperText
          className="text-2xl sm:text-3xl font-display tracking-wider text-[#121212] dark:text-[#F4F4F2] group-hover:text-[#E10600] transition-colors"
          duration={600}
        >
          GADI KISHORE
        </HyperText>
      </a>

      {/* Center Nav Pill Menu */}
      <nav className="pointer-events-auto hidden md:flex items-center rounded-lg border border-[rgba(18,18,18,0.16)] dark:border-white/15 bg-[#EFEFED]/90 dark:bg-[#161616]/90 backdrop-blur-md shadow-xs overflow-hidden">
        <a
          href="#about"
          className="px-4 py-2 font-display text-sm sm:text-base tracking-wider text-[#121212] dark:text-[#E2E2E0] border-r border-[rgba(18,18,18,0.14)] dark:border-white/10 hover:bg-[#121212] dark:hover:bg-[#F4F4F2] hover:text-[#F4F4F2] dark:hover:text-[#121212] transition-colors"
        >
          ABOUT
        </a>
        <a
          href="#domains"
          className="px-4 py-2 font-display text-sm sm:text-base tracking-wider text-[#121212] dark:text-[#E2E2E0] border-r border-[rgba(18,18,18,0.14)] dark:border-white/10 hover:bg-[#121212] dark:hover:bg-[#F4F4F2] hover:text-[#F4F4F2] dark:hover:text-[#121212] transition-colors"
        >
          DOMAINS
        </a>
        <a
          href="#projects"
          className="px-4 py-2 font-display text-sm sm:text-base tracking-wider text-[#121212] dark:text-[#E2E2E0] border-r border-[rgba(18,18,18,0.14)] dark:border-white/10 hover:bg-[#121212] dark:hover:bg-[#F4F4F2] hover:text-[#F4F4F2] dark:hover:text-[#121212] transition-colors"
        >
          PROJECTS
        </a>
        <a
          href="#hackathons"
          className="px-4 py-2 font-display text-sm sm:text-base tracking-wider text-[#121212] dark:text-[#E2E2E0] border-r border-[rgba(18,18,18,0.14)] dark:border-white/10 hover:bg-[#121212] dark:hover:bg-[#F4F4F2] hover:text-[#F4F4F2] dark:hover:text-[#121212] transition-colors"
        >
          HACKATHONS
        </a>
        <a
          href="#credentials"
          className="px-4 py-2 font-display text-sm sm:text-base tracking-wider text-[#121212] dark:text-[#E2E2E0] hover:bg-[#121212] dark:hover:bg-[#F4F4F2] hover:text-[#F4F4F2] dark:hover:text-[#121212] transition-colors"
        >
          CREDENTIALS
        </a>
      </nav>

      {/* Right Controls */}
      <div className="pointer-events-auto flex items-center gap-3">
        <ResumeDownload compact className="hidden sm:inline-flex" />
        {/* MagicUI Animated Theme Toggler */}
        <AnimatedThemeToggler
          variant="circle"
          duration={500}
          title="Toggle Light / Dark Mode"
        />

        <motion.a
          href="#contact"
          whileHover={
            prefersReducedMotion
              ? undefined
              : {
                  x: 3,
                  y: -3,
                  scale: 1.015,
                  backgroundColor: "#FF5A1F",
                  color: "#FFFFFF",
                  borderColor: "#FF5A1F",
                  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                }
          }
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group relative inline-flex items-center gap-2 bg-[#121212] dark:bg-[#F4F4F2] text-[#F4F4F2] dark:text-[#121212] px-4 py-1.5 rounded-md font-display text-sm sm:text-base tracking-wider shadow-xs cursor-pointer select-none transition-colors duration-300 border border-transparent"
        >
          <span>CONTACT</span>
          <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </motion.a>
      </div>
    </motion.header>
  );
}

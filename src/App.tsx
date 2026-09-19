import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Preloader } from "./components/Preloader";
import { SmoothCursor } from "./components/magicui/smooth-cursor";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { DomainsSection } from "./components/DomainsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { HackathonsSection } from "./components/HackathonsSection";
import { CertificationsSection } from "./components/CertificationsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="min-h-screen bg-[#EFEFED] dark:bg-[#0C0C0C] text-[#121212] dark:text-[#F4F4F2] font-body selection:bg-[#E10600] selection:text-white relative transition-colors duration-300">
      {/* Subtle Archival Film Grain Texture (3.5% opacity) */}
      <div className="film-grain" aria-hidden="true" />

      {/* MagicUI Smooth Cursor */}
      <SmoothCursor />

      {/* Loading Intro Animation with MagicUI NumberTicker and HyperText */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader key="preloader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Presentation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {/* Pinned Floating Navigation */}
        <Navbar />

        {/* Core Container */}
        <main className="max-w-[1240px] mx-auto px-5 sm:px-8">
          {/* Hero Section with MagicUI Globe on the right */}
          <HeroSection />

          {/* About Profile Bento Section */}
          <AboutSection />

          {/* Capabilities & Domains Section */}
          <DomainsSection />

          {/* Real Featured Projects */}
          <ProjectsSection />

          {/* Screen-Filling Hackathons */}
          <HackathonsSection />

          {/* Industry Certifications */}
          <CertificationsSection />

          {/* High-Impact Contact & Socials with MagicUI Dock */}
          <ContactSection />

          {/* Minimalist Footer */}
          <Footer />
        </main>
      </motion.div>
    </div>
  );
}

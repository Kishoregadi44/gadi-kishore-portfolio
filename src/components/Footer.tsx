export function Footer() {
  return (
    <footer className="py-12 border-t border-[rgba(18,18,18,0.16)] dark:border-white/10 text-xs font-mono text-[#666666] dark:text-[#A0A0A0] flex flex-col sm:flex-row justify-between items-center gap-4">
      <div>
        © 2026 GADI KISHORE • AI / GEN AI ENGINEER INTERN CANDIDATE • VIIT.
      </div>
      <div className="flex flex-wrap gap-4 font-medium text-[#121212] dark:text-[#F4F4F2]">
        <a href="#about" className="hover:underline">
          ABOUT
        </a>
        <a href="#domains" className="hover:underline">
          DOMAINS
        </a>
        <a href="#projects" className="hover:underline">
          PROJECTS
        </a>
        <a href="#hackathons" className="hover:underline">
          HACKATHONS
        </a>
        <a href="#credentials" className="hover:underline">
          CERTIFICATES & CREDENTIALS
        </a>
        <a href="#contact" className="hover:underline">
          CONTACT
        </a>
      </div>
    </footer>
  );
}

import { useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";

interface PreloaderProps {
  onComplete: () => void;
  key?: string;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const delay = prefersReducedMotion ? 250 : 1550;
    const timer = window.setTimeout(() => {
      onComplete();
    }, delay);

    return () => window.clearTimeout(timer);
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{
        y: "-100%",
        transition: {
          duration: prefersReducedMotion ? 0.15 : 0.85,
          ease: [0.76, 0, 0.24, 1],
        },
      }}
      className="fixed inset-0 z-100 flex items-center justify-center bg-[#121212] overflow-hidden select-none px-4 sm:px-8"
      aria-label="Loading portfolio"
      role="status"
    >
      {/* Overflow-hidden mask for the upward wordmark reveal */}
      <div className="w-full max-w-[1440px] overflow-hidden flex items-center justify-center">
        <motion.span
          initial={
            prefersReducedMotion ? { y: 0, opacity: 1 } : { y: "105%", opacity: 0.2 }
          }
          animate={{ y: "0%", opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0.15 : 0.95,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="block font-display uppercase text-center leading-[0.86] tracking-[-0.015em] text-[#FF5A1F] bg-clip-text text-transparent"
          style={{
            fontSize: "clamp(4.25rem, 23vw, 22rem)",
            backgroundImage:
              "linear-gradient(to bottom, #FF5A1F 0%, rgba(255, 90, 31, 0.78) 56%, rgba(255, 90, 31, 0.08) 100%)",
          }}
        >
          PORTFOLIO
        </motion.span>
      </div>
    </motion.div>
  );
}
